## tokenizes: tokens

```
import[0,6] string[7,17|8,16]="./a.json" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ImportDeclaration[0,40]
    source: Literal[7,17] value="./a.json" raw="\"./a.json\""
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import "./a.json"with{ type: "json" };
```

## prints {"mode":"minify"}: code

```
import"./a.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import "./a.json" with { type: "json" };
```
