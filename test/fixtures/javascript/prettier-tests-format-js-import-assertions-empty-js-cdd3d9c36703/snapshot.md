## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,15] name[16,20] string[21,31|22,30]="foo.json" export[32,38] *[39,40] name[41,43] name[44,47] name[48,52] string[53,63|54,62]="bar.json" name[64,70] {[71,72] }[73,74] export[75,81] *[82,83] name[84,86] name[87,90] name[91,95] string[96,106|97,105]="baz.json" name[107,113] {[114,115] comment[116,129|118,127|116,118]/* }[130,131] import[133,139] *[140,141] name[142,144] name[145,148] name[149,153] string[154,164|155,163]="foo.json" import[165,171] *[172,173] name[174,176] name[177,180] name[181,185] string[186,196|187,195]="bar.json" name[197,203] {[204,205] }[206,207] import[208,214] *[215,216] name[217,219] name[220,223] name[224,228] string[229,239|230,238]="baz.json" name[240,246] {[247,248] comment[249,262|251,260|249,251]/* }[263,264] end=264
```

## parses: tree

```
Program[0,264] sourceType="module"
  body[0]: ExportAllDeclaration[0,31]
    exported: Identifier[12,15] name="foo"
    source: Literal[21,31] value="foo.json" raw="\"foo.json\""
  body[1]: ExportAllDeclaration[32,74]
    exported: Identifier[44,47] name="bar"
    source: Literal[53,63] value="bar.json" raw="\"bar.json\""
  body[2]: ExportAllDeclaration[75,131]
    exported: Identifier[87,90] name="baz"
    source: Literal[96,106] value="baz.json" raw="\"baz.json\""
  body[3]: ImportDeclaration[133,164]
    specifiers: ImportNamespaceSpecifier[140,148]
      local: Identifier[145,148] name="foo"
    source: Literal[154,164] value="foo.json" raw="\"foo.json\""
  body[4]: ImportDeclaration[165,207]
    specifiers: ImportNamespaceSpecifier[172,180]
      local: Identifier[177,180] name="bar"
    source: Literal[186,196] value="bar.json" raw="\"bar.json\""
  body[5]: ImportDeclaration[208,264]
    specifiers: ImportNamespaceSpecifier[215,223]
      local: Identifier[220,223] name="baz"
    source: Literal[229,239] value="baz.json" raw="\"baz.json\""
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
export * as bar from "bar.json" assert { }
export * as baz from "baz.json" assert { /* comment */ }

import * as foo from "foo.json"
import * as bar from "bar.json" assert { }
import * as baz from "baz.json" assert { /* comment */ }
```
