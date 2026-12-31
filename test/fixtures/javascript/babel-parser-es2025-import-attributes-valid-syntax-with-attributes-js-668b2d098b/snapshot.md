## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" }[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ImportDeclaration[0,49]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[34,46]
      key: Identifier[34,38] name="type"
      value: Literal[40,46] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import foo from "foo.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import foo from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import foo from "foo.json" with { type: "json" };

```
