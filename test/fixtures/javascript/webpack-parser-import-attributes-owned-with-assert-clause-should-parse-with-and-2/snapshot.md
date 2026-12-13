## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" name[18,24] {[25,26] name[27,31] :[31,32] string[33,39|34,38]="json" }[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ImportDeclaration[0,42]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
    attributes: ImportAttribute[27,39]
      key: Identifier[27,31] name="type"
      value: Literal[33,39] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import x from "x"assert{ type: "json" };
```

## prints {"mode":"minify"}: code

```
import x from"x"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
import x from "x" assert { type: "json" };
```
