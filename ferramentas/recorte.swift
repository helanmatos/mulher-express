import Vision; import CoreImage; import Foundation; import ImageIO; import UniformTypeIdentifiers
let ctx = CIContext()
for a in CommandLine.arguments.dropFirst(2) {
  let u = URL(fileURLWithPath: a)
  guard let ci = CIImage(contentsOf: u) else { print("falhou", a); continue }
  let h = VNImageRequestHandler(ciImage: ci)
  let r = VNGenerateForegroundInstanceMaskRequest()
  do { try h.perform([r]); guard let o = r.results?.first else { print("sem pessoa", a); continue }
    let b = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: false)
    let out = URL(fileURLWithPath: CommandLine.arguments[1]).appendingPathComponent(u.deletingPathExtension().lastPathComponent + ".png")
    try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: b), to: out, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print("ok", out.lastPathComponent)
  } catch { print("erro", a, error) }
}
