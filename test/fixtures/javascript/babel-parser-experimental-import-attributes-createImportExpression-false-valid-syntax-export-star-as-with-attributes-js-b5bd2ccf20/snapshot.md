## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,15] name[16,20] string[21,31|22,30]="foo.json" with[32,36] {[37,38] name[39,43] :[43,44] string[45,51|46,50]="json" }[52,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExportAllDeclaration[0,54]
    exported: Identifier[12,15] name="foo"
    source: Literal[21,31] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[39,51]
      key: Identifier[39,43] name="type"
      value: Literal[45,51] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export * as foo from "foo.json"with{
  type: "json"
};
```

## prints {"mode":"minify"}: code

```
export*as foo from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export * as foo from "foo.json" with { type: "json" };

```
