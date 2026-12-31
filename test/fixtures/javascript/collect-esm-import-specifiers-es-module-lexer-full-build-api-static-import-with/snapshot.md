## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,22|15,21]="./a.js" with[23,27] {[28,29] name[30,34] :[34,35] string[36,42|37,41]="json" }[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ImportDeclaration[0,45]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,22] value="./a.js" raw="'./a.js'"
    attributes: ImportAttribute[30,42]
      key: Identifier[30,34] name="type"
      value: Literal[36,42] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a.js" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import a from"./a.js"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import a from './a.js' with { type: "json" };
```
