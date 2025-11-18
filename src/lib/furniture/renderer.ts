/**
 * Isometric Renderer
 * 
 * Generates pixel art sprites for furniture in both 2D and 3D views.
 * Supports rotation, custom colors, and pixel art shading.
 * 
 * @module isometric-renderer
 */

import type {
  FurnitureModel,
  FurnitureDimensions,
  SpriteConfig,
  GeneratedSprite,
  ViewMode,
  Rotation,
  RenderContext
} from '@/types/furniture'

/**
 * Isometric renderer for generating furniture sprites.
 * Creates pixel art representations in 2D top-down or 3D isometric views.
 * 
 * @class IsometricRenderer
 * 
 * @example
 * const renderer = new IsometricRenderer()
 * const sprite = renderer.generateSprite(model, config)
 */
export class IsometricRenderer {
  /**
   * Generates a sprite for a furniture model.
   * 
   * @param model - Furniture model to render
   * @param config - Sprite configuration
   * @returns Generated sprite with canvas
   */
  generateSprite(model: FurnitureModel, config: SpriteConfig): GeneratedSprite {
    const dimensions = model.dimensions[config.size]
    
    if (!dimensions) {
      throw new Error(`Invalid size ${config.size} for model ${model.id}`)
    }

    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    if (!ctx) {
      throw new Error('Failed to get canvas context')
    }

    // Calculate canvas size based on view mode
    const { width, height } = this.calculateCanvasSize(
      dimensions,
      config.viewMode,
      config.pixelsPerUnit
    )

    canvas.width = width
    canvas.height = height

    // Create render context
    const renderContext: RenderContext = {
      ctx,
      model,
      dimensions,
      viewMode: config.viewMode,
      pixelsPerUnit: config.pixelsPerUnit
    }

    // Render based on view mode
    if (config.viewMode === '2d') {
      this.render2DTopView(renderContext)
    } else {
      this.render3DIsometric(renderContext)
    }

    // Apply rotation if needed
    if (config.rotation !== 0) {
      this.applyRotation(canvas, config.rotation)
    }

    return {
      canvas,
      width: canvas.width,
      height: canvas.height,
      config,
      timestamp: Date.now()
    }
  }

  /**
   * Calculates required canvas size for rendering.
   * @private
   */
  private calculateCanvasSize(
    dimensions: FurnitureDimensions,
    viewMode: ViewMode,
    pixelsPerUnit: number
  ): { width: number; height: number } {
    if (viewMode === '2d') {
      return {
        width: dimensions.width * pixelsPerUnit,
        height: dimensions.depth * pixelsPerUnit
      }
    }

    // Isometric view requires more space
    const isoWidth = (dimensions.width + dimensions.depth) * pixelsPerUnit * 0.5
    const isoHeight = (dimensions.width + dimensions.depth) * pixelsPerUnit * 0.25 + 
                      dimensions.height * pixelsPerUnit

    return {
      width: Math.ceil(isoWidth),
      height: Math.ceil(isoHeight)
    }
  }

  /**
   * Renders furniture in 2D top-down view.
   * @private
   */
  private render2DTopView(context: RenderContext): void {
    const { ctx, model, dimensions, pixelsPerUnit } = context
    const width = dimensions.width * pixelsPerUnit
    const height = dimensions.depth * pixelsPerUnit

    // Fill with base color
    ctx.fillStyle = model.baseColor
    ctx.fillRect(0, 0, width, height)

    // Add border
    ctx.strokeStyle = this.darkenColor(model.baseColor, 0.3)
    ctx.lineWidth = 1
    ctx.strokeRect(0.5, 0.5, width - 1, height - 1)

    // Add accent if available
    if (model.accentColor) {
      ctx.fillStyle = model.accentColor
      const padding = pixelsPerUnit * 0.2
      ctx.fillRect(
        padding,
        padding,
        width - padding * 2,
        height - padding * 2
      )
    }
  }

  /**
   * Renders furniture in 3D isometric view.
   * @private
   */
  private render3DIsometric(context: RenderContext): void {
    const { ctx, model, dimensions, pixelsPerUnit } = context

    // Draw isometric box
    this.drawIsometricBox(
      ctx,
      0,
      0,
      dimensions.width * pixelsPerUnit,
      dimensions.depth * pixelsPerUnit,
      dimensions.height * pixelsPerUnit,
      model.baseColor,
      model.accentColor
    )

    // Apply pixel art shading
    this.applyPixelArtShading(ctx, ctx.canvas.width, ctx.canvas.height)
  }

  /**
   * Draws an isometric box (basic furniture shape).
   * @private
   */
  private drawIsometricBox(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    depth: number,
    height: number,
    baseColor: string,
    accentColor?: string
  ): void {
    // Isometric projection constants
    const cos30 = Math.cos(Math.PI / 6)
    const sin30 = Math.sin(Math.PI / 6)

    // Calculate isometric coordinates
    const isoWidth = width * cos30
    const isoDepth = depth * cos30

    // Top face
    ctx.fillStyle = this.lightenColor(baseColor, 0.2)
    ctx.beginPath()
    ctx.moveTo(x + isoWidth, y)
    ctx.lineTo(x + isoWidth * 2, y + isoDepth * sin30)
    ctx.lineTo(x + isoWidth, y + isoDepth)
    ctx.lineTo(x, y + isoDepth * sin30)
    ctx.closePath()
    ctx.fill()

    // Left face
    ctx.fillStyle = baseColor
    ctx.beginPath()
    ctx.moveTo(x, y + isoDepth * sin30)
    ctx.lineTo(x, y + isoDepth * sin30 + height)
    ctx.lineTo(x + isoWidth, y + isoDepth + height)
    ctx.lineTo(x + isoWidth, y + isoDepth)
    ctx.closePath()
    ctx.fill()

    // Right face
    ctx.fillStyle = this.darkenColor(baseColor, 0.15)
    ctx.beginPath()
    ctx.moveTo(x + isoWidth, y + isoDepth)
    ctx.lineTo(x + isoWidth, y + isoDepth + height)
    ctx.lineTo(x + isoWidth * 2, y + isoDepth * sin30 + height)
    ctx.lineTo(x + isoWidth * 2, y + isoDepth * sin30)
    ctx.closePath()
    ctx.fill()

    // Add accent stripe if available
    if (accentColor) {
      const stripeHeight = height * 0.3
      ctx.fillStyle = accentColor
      ctx.fillRect(
        x,
        y + isoDepth * sin30 + height - stripeHeight,
        isoWidth,
        stripeHeight
      )
    }
  }

  /**
   * Applies rotation to a canvas.
   * @private
   */
  private applyRotation(canvas: HTMLCanvasElement, rotation: Rotation): void {
    if (rotation === 0) return

    const tempCanvas = document.createElement('canvas')
    const tempCtx = tempCanvas.getContext('2d')
    
    if (!tempCtx) return

    // For 90 and 270 degrees, swap width and height
    if (rotation === 90 || rotation === 270) {
      tempCanvas.width = canvas.height
      tempCanvas.height = canvas.width
    } else {
      tempCanvas.width = canvas.width
      tempCanvas.height = canvas.height
    }

    // Apply rotation
    tempCtx.save()
    tempCtx.translate(tempCanvas.width / 2, tempCanvas.height / 2)
    tempCtx.rotate((rotation * Math.PI) / 180)
    tempCtx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2)
    tempCtx.restore()

    // Copy back to original canvas
    canvas.width = tempCanvas.width
    canvas.height = tempCanvas.height
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(tempCanvas, 0, 0)
    }
  }

  /**
   * Applies pixel art shading effect.
   * @private
   */
  private applyPixelArtShading(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    const imageData = ctx.getImageData(0, 0, width, height)
    const data = imageData.data

    // Simple dithering pattern for pixel art effect
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4
        
        // Skip transparent pixels
        if (data[i + 3] === 0) continue

        // Apply subtle dithering
        if ((x + y) % 2 === 0) {
          data[i] = Math.max(0, data[i] - 5)
          data[i + 1] = Math.max(0, data[i + 1] - 5)
          data[i + 2] = Math.max(0, data[i + 2] - 5)
        }
      }
    }

    ctx.putImageData(imageData, 0, 0)
  }

  /**
   * Lightens a color by a factor.
   * @private
   */
  private lightenColor(color: string, factor: number): string {
    const rgb = this.hexToRgb(color)
    if (!rgb) return color

    return this.rgbToHex(
      Math.min(255, Math.floor(rgb.r + (255 - rgb.r) * factor)),
      Math.min(255, Math.floor(rgb.g + (255 - rgb.g) * factor)),
      Math.min(255, Math.floor(rgb.b + (255 - rgb.b) * factor))
    )
  }

  /**
   * Darkens a color by a factor.
   * @private
   */
  private darkenColor(color: string, factor: number): string {
    const rgb = this.hexToRgb(color)
    if (!rgb) return color

    return this.rgbToHex(
      Math.floor(rgb.r * (1 - factor)),
      Math.floor(rgb.g * (1 - factor)),
      Math.floor(rgb.b * (1 - factor))
    )
  }

  /**
   * Converts hex color to RGB.
   * @private
   */
  private hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        }
      : null
  }

  /**
   * Converts RGB to hex color.
   * @private
   */
  private rgbToHex(r: number, g: number, b: number): string {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16)
      return hex.length === 1 ? '0' + hex : hex
    }).join('')
  }
}
