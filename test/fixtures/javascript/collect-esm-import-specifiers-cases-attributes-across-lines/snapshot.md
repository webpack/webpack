## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,24|15,23]="./a.json" with[25,29] {[30,31] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ImportDeclaration[0,48]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,24] value="./a.json" raw="\"./a.json\""
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import a from"./a.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import a from "./a.json" with {
	type: "json"
};
```
