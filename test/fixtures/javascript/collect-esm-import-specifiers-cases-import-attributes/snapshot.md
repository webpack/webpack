## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,24|15,23]="./a.json" with[25,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ImportDeclaration[0,47]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,24] value="./a.json" raw="\"./a.json\""
    attributes: ImportAttribute[32,44]
      key: Identifier[32,36] name="type"
      value: Literal[38,44] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a.json"with{ type: "json" };
```

## prints {"mode":"minify"}: code

```
import a from"./a.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import a from "./a.json" with { type: "json" };
```
