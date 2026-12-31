## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" ,[37,38] }[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ImportDeclaration[0,41]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import x from "x" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import x from"x"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import x from "x" with { type: "json", };
```
