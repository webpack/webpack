## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,34|25,33]="foo.json" with[35,39] {[40,41] name[42,46] :[46,47] string[48,54|49,53]="json" ,[54,55] name[56,70] :[70,71] string[72,78|73,77]="true" }[79,80] ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExportNamedDeclaration[0,81]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="default"
      exported: Identifier[9,16] name="default"
    source: Literal[24,34] value="foo.json" raw="\"foo.json\""
    attributes[0]: ImportAttribute[42,54]
      key: Identifier[42,46] name="type"
      value: Literal[48,54] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[56,78]
      key: Identifier[56,70] name="hasOwnProperty"
      value: Literal[72,78] value="true" raw="\"true\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "foo.json" with {
  type: "json",
  hasOwnProperty: "true"
};
```

## prints {"mode":"minify"}: code

```
export{default}from"foo.json"with{type:"json",hasOwnProperty:"true"};
```

## prints {"mode":"copy"}: code

```
export { default } from "foo.json" with { type: "json", hasOwnProperty: "true" };

```
