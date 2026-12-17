## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,15] name[16,20] string[21,31|22,30]="foo.json" export[32,38] *[39,40] name[41,43] name[44,47] name[48,52] string[53,63|54,62]="bar.json" with[64,68] {[69,70] }[71,72] export[73,79] *[80,81] name[82,84] name[85,88] name[89,93] string[94,104|95,103]="baz.json" with[105,109] {[110,111] comment[112,125|114,123|112,114]/* }[126,127] import[129,135] *[136,137] name[138,140] name[141,144] name[145,149] string[150,160|151,159]="foo.json" import[161,167] *[168,169] name[170,172] name[173,176] name[177,181] string[182,192|183,191]="bar.json" with[193,197] {[198,199] }[200,201] import[202,208] *[209,210] name[211,213] name[214,217] name[218,222] string[223,233|224,232]="baz.json" with[234,238] {[239,240] comment[241,254|243,252|241,243]/* }[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: ExportAllDeclaration[0,31]
    exported: Identifier[12,15] name="foo"
    source: Literal[21,31] value="foo.json" raw="\"foo.json\""
  body[1]: ExportAllDeclaration[32,72]
    exported: Identifier[44,47] name="bar"
    source: Literal[53,63] value="bar.json" raw="\"bar.json\""
  body[2]: ExportAllDeclaration[73,127]
    exported: Identifier[85,88] name="baz"
    source: Literal[94,104] value="baz.json" raw="\"baz.json\""
  body[3]: ImportDeclaration[129,160]
    specifiers: ImportNamespaceSpecifier[136,144]
      local: Identifier[141,144] name="foo"
    source: Literal[150,160] value="foo.json" raw="\"foo.json\""
  body[4]: ImportDeclaration[161,201]
    specifiers: ImportNamespaceSpecifier[168,176]
      local: Identifier[173,176] name="bar"
    source: Literal[182,192] value="bar.json" raw="\"bar.json\""
  body[5]: ImportDeclaration[202,256]
    specifiers: ImportNamespaceSpecifier[209,217]
      local: Identifier[214,217] name="baz"
    source: Literal[223,233] value="baz.json" raw="\"baz.json\""
```

## prints {"mode":"beautify"}: code

```
export * as foo from "foo.json";
export * as bar from "bar.json";
export * as baz from "baz.json";

import * as foo from "foo.json";
import * as bar from "bar.json";
import * as baz from "baz.json";
```

## prints {"mode":"minify"}: code

```
export*as foo from"foo.json";export*as bar from"bar.json";export*as baz from"baz.json";import*as foo from"foo.json";import*as bar from"bar.json";import*as baz from"baz.json";
```

## prints {"mode":"copy"}: code

```
export * as foo from "foo.json"
export * as bar from "bar.json" with { }
export * as baz from "baz.json" with { /* comment */ }

import * as foo from "foo.json"
import * as bar from "bar.json" with { }
import * as baz from "baz.json" with { /* comment */ }

```
