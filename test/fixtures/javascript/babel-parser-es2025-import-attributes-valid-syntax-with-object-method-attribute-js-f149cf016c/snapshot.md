## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" ,[46,47] name[48,62] :[62,63] string[64,70|65,69]="true" }[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ImportDeclaration[0,73]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes[0]: ImportAttribute[34,46]
      key: Identifier[34,38] name="type"
      value: Literal[40,46] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[48,70]
      key: Identifier[48,62] name="hasOwnProperty"
      value: Literal[64,70] value="true" raw="\"true\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo.json" with { type: "json", hasOwnProperty: "true" };
```

## prints {"mode":"minify"}: code

```
import foo from"foo.json"with{type:"json",hasOwnProperty:"true"};
```

## prints {"mode":"copy"}: code

```
import foo from "foo.json" with { type: "json", hasOwnProperty: "true" };

```
