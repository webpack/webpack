## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] function[12,20] name[21,25] string[26,31|27,30]="foo" export[32,38] *[39,40] name[41,43] const[44,49] name[50,54] string[55,60|56,59]="foo" export[61,67] *[68,69] name[70,72] name[73,75] name[76,80] string[81,86|82,85]="foo" export[87,93] *[94,95] name[96,98] name[99,103] name[104,108] string[109,114|110,113]="foo" end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: ExportAllDeclaration[0,31]
    exported: Identifier[12,20] name="function"
    source: Literal[26,31] value="foo" raw="'foo'"
  body[1]: ExportAllDeclaration[32,60]
    exported: Identifier[44,49] name="const"
    source: Literal[55,60] value="foo" raw="'foo'"
  body[2]: ExportAllDeclaration[61,86]
    exported: Identifier[73,75] name="as"
    source: Literal[81,86] value="foo" raw="'foo'"
  body[3]: ExportAllDeclaration[87,114]
    exported: Identifier[99,103] name="from"
    source: Literal[109,114] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
export * as function from "foo";
export * as const from "foo";
export * as as from "foo";
export * as from from "foo";
```

## prints {"mode":"minify"}: code

```
export*as function from"foo";export*as const from"foo";export*as as from"foo";export*as from from"foo";
```

## prints {"mode":"copy"}: code

```
export * as function from 'foo'
export * as const from 'foo'
export * as as from 'foo'
export * as from from 'foo'

```
