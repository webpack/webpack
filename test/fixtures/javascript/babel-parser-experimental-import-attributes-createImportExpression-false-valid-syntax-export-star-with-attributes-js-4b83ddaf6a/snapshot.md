## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,24|15,23]="foo.json" with[25,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExportAllDeclaration[0,47]
    source: Literal[14,24] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[32,44]
      key: Identifier[32,36] name="type"
      value: Literal[38,44] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export * from "foo.json"with{
  type: "json"
};
```

## prints {"mode":"minify"}: code

```
export*from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export * from "foo.json" with { type: "json" };

```
