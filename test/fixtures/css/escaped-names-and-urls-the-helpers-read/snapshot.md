## tokenizes: tokens

```
delim[0,1] ident[1,6] comma[6,7] delim[7,8] ident[8,13] comma[13,14] delim[14,15] ident[15,19] comma[19,20] delim[20,21] ident[21,30] comma[30,31] delim[31,32] ident[32,36] comma[36,37] hash[37,47|38,47]# left-curly-bracket[47,48] whitespace[48,50] ident[50,60] colon[60,61] url[61,83|65,82] semicolon[83,84] whitespace[84,86] ident[86,89] colon[89,90] function[90,94|90,93] string[94,107|95,106] right-parenthesis[107,108] comma[108,109] url[109,123|114,121] comma[123,124] url[124,156|128,155] semicolon[156,157] whitespace[157,158] right-curly-bracket[158,159] whitespace[159,160] end=160
```

## parses: tree

```
Stylesheet[0,160]
  rules: QualifiedRule[0,159] block[47,159]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="a\tb"
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,13] value="1a"
    prelude[5]: Comma[13,14] value=","
    prelude[6]: Delim[14,15] value="."
    prelude[7]: Ident[15,19] value="-1a"
    prelude[8]: Comma[19,20] value=","
    prelude[9]: Delim[20,21] value="."
    prelude[10]: Ident[21,30] value="1-start"
    prelude[11]: Comma[30,31] value=","
    prelude[12]: Delim[31,32] value="."
    prelude[13]: Ident[32,36] value="--x"
    prelude[14]: Comma[36,37] value=","
    prelude[15]: Hash[37,47] value="1f" id name[38,47]
    declarations[0]: Declaration[50,83] name="background" name[50,60] value[61,83]
      value: Url[61,83] value="./images/a.png" value[65,82]
    declarations[1]: Declaration[86,156] name="src" name[86,89] value[90,156]
      value[0]: Function[90,108] name="url" name[90,93]
        value: String[94,107] value="./a%21b.png" value[95,106]
      value[1]: Comma[108,109] value=","
      value[2]: Url[109,123] value="img.png" value[114,121]
      value[3]: Comma[123,124] value=","
      value[4]: Url[124,156] value="data:image/png;base64,AA%2F" value[128,155]
```

## prints {"mode":"beautify"}: code

```
.a\9 b,
.\31 a,
.\-1a,
.\31-start,
.\--x,
#\000031 f {
  background: url(./im\61 ges/a.png);
  src: url("./a%21b.png"), url(img.png), url(data:image/png;base64,AA%2F);
}

```

## prints {"mode":"minify"}: code

```
#\000031f,.\--x,.\-1a,.\31 a,.\31-start,.a\9 b{background:url(./im\61 ges/a.png);src:url(./a%21b.png),url(img.png),url(data:image/png;base64,AA/)}
```

## prints {"mode":"copy"}: code

```
.a\9 b,.\31 a,.\-1a,.\31-start,.\--x,#\000031 f{
	background:url(./im\61 ges/a.png);
	src:url("./a%21b.png"),url( img.png	),url(data:image/png;base64,AA%2F);
}

```

## answers its calls: answers

```
escapeIdentifier("a\tb") = "a\\9 b"
escapeIdentifier("\t1") = "\\9 1"
escapeIdentifier("a\\\tb") = "a\\\\\\9 b"
escapeIdentifier("\\\t") = "\\\\\\9"
escapeIdentifier("-1a") = "\\-1a"
escapeIdentifier("--x") = "\\--x"
escapeIdentifier("-a") = "-a"
escapeIdentifier("1a") = "\\31 a"
escapeIdentifier("a\u0001b") = "a\\1 b"
escapeIdentifier("a\u007fz") = "a\\7Fz"
escapeIdentifier("-") = "\\-"
normalizeUrl("./images/photo.png", false) = "./images/photo.png"
normalizeUrl("", false) = ""
normalizeUrl("\\1F600.png", false) = "😀.png"
normalizeUrl("a\\0 b", false) = "a�b"
normalizeUrl("\\D800 x", false) = "�x"
normalizeUrl("\\110000 y", false) = "�y"
normalizeUrl("./im\\61 ges/a.png", false) = "./images/a.png"
normalizeUrl("a\\(b", false) = "a(b"
normalizeUrl("  img.png\t ", false) = "img.png"
normalizeUrl("im\\\ng.png", false) = "im\ng.png"
normalizeUrl("./%2E/img.png", false) = "././img.png"
normalizeUrl("d%41.png", false) = "dA.png"
normalizeUrl("%E0%A4%A.png", false) = "%E0%A4%A.png"
normalizeUrl("data:image/png;base64,AA%2F", false) = "data:image/png;base64,AA%2F"
normalizeUrl("DATA:text/plain,x%41", false) = "DATA:text/plain,x%41"
normalizeUrl("./a%21b.png", false) = "./a\u0000!b.png"
normalizeUrl("!./loader.js!./a%21b.png", false) = "!./loader.js!./a\u0000!b.png"
normalizeUrl("https://example.com/a!b%21c.png", false) = "https://example.com/a!b!c.png"
normalizeUrl("im\\\ng.png", true) = "img.png"
terminateIdentifier("foo") = "foo"
terminateIdentifier("\\31") = "\\31 "
terminateIdentifier("\\000031") = "\\000031 "
terminateIdentifier("\\000031f") = "\\000031f"
terminateIdentifier("\\31 ") = "\\31 "
terminateIdentifier("\\31-start") = "\\31-start"
terminateIdentifier("\\\\31") = "\\\\31"
terminateIdentifier("\\\\\\31") = "\\\\\\31 "
terminateIdentifier("\\--foo") = "\\--foo"
isDigit(48) = true
isDigit(57) = true
isDigit(97) = false
isHexDigit(97) = true
isHexDigit(70) = true
isHexDigit(103) = false
isLetter(97) = true
isLetter(90) = true
isLetter(95) = false
isIdentStartCodePoint(233) = true
isIdentStartCodePoint(95) = true
isIdentStartCodePoint(97) = true
isIdentStartCodePoint(49) = false
isIdentStartCodePoint(45) = false
isIdentCodePoint(49) = true
isIdentCodePoint(45) = true
isIdentCodePoint(233) = true
isIdentCodePoint(32) = false
containsSubstitutionFunction("var(--x)") = true
containsSubstitutionFunction("calc(1px + env(safe-area-inset-top))") = true
containsSubstitutionFunction("calc(1px + 2px)") = false
containsSubstitutionFunction("red") = false
trimCssWhiteSpace(" \t\na\n\f ") = "a"
trimCssWhiteSpace("   ") = ""
trimCssWhiteSpace("\u00a0x\u00a0") = "\u00a0x\u00a0"
trimCssWhiteSpace("ab") = "ab"
rangeEquals("a{color}", 2, 7, "color") = true
rangeEquals("a{Color}", 2, 7, "color") = false
rangeEquals("a{color}", 2, 6, "color") = false
rangeAsciiCaseInsensitiveMatch("@MeDiA x", 1, 6, "media") = true
rangeAsciiCaseInsensitiveMatch("@medic x", 1, 6, "media") = false
rangeAsciiCaseInsensitiveMatch("@media x", 1, 7, "media") = false
toLowerCaseIfNeeded("color") = "color"
toLowerCaseIfNeeded("COLOR") = "color"
toLowerCaseIfNeeded("Été") = "été"
asciiLowercaseName("color") = "color"
asciiLowercaseName("BackGround") = "background"
asciiLowercaseName("ÉA") = "Éa"
asciiLowercaseName("\\47 Rid") = "\\47 Rid"
isDashedIdentifier("--x") = true
isDashedIdentifier("--") = false
isDashedIdentifier("-x") = false
isSimpleIdentifier("foo-bar") = true
isSimpleIdentifier("-foo") = true
isSimpleIdentifier("1a") = false
isSimpleIdentifier("a b") = false
isSimpleIdentifier("a\\62") = false
skipEscape("\\41 b", 0) = 4
skipEscape("a\\x", 1) = 3
skipEscape("\\", 0) = 1
pickTransforms({"foldCase":false,"shortenNumbers":true,"convertLengthUnits":true}) = {"foldCase":false,"shortenNumbers":true}
pickTransforms({}) = undefined
wouldFuseTokens(49, ".5", "0-1") = true
wouldFuseTokens(49, "-2", "0-1") = false
wouldFuseTokens(45, ".5px", "0+1-") = true
wouldFuseTokens(45, ".5px", "p0-1-") = false
wouldFuseTokens(49, ".5", "p0-1-1-1") = false
wouldFuseTokens(49, ".5", "0-1-1-1") = true
splitPrintedComponents("0-.5px") = ["0","-.5px"]
splitPrintedComponents("0-1-.5px") = ["0","-1","-.5px"]
splitPrintedComponents("p0-.5px") = ["p0-",".5px"]
```
