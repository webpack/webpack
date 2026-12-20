## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] default[12,19] name[20,24] string[25,30|26,29]="foo" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportAllDeclaration[0,31]
    exported: Identifier[12,19] name="default"
    source: Literal[25,30] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export * as default from "foo";
```

## prints {"mode":"minify"}: code

```
export*as default from"foo";
```

## prints {"mode":"copy"}: code

```
export * as default from "foo";

```
