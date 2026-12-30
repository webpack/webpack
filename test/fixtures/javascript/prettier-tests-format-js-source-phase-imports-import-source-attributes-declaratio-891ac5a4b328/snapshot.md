## tokenizes: tokens

```
import[0,6] name[7,13] name[14,15] name[16,20] string[21,24|22,23]="x" with[25,29] {[30,31] name[32,36] :[36,37] string[38,43|39,42]="val" }[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ImportDeclaration[0,46] phase="source"
    specifiers: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="s"
    source: Literal[21,24] value="x" raw="\"x\""
    attributes: ImportAttribute[32,43]
      key: Identifier[32,36] name="attr"
      value: Literal[38,43] value="val" raw="\"val\""
```

## prints {"mode":"beautify"}: code

```
import source s from "x" with { attr: "val" };
```

## prints {"mode":"minify"}: code

```
import source s from"x"with{attr:"val"};
```

## prints {"mode":"copy"}: code

```
import source s from "x" with { attr: "val" };

```
