## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,20] name[21,25] string[26,29|27,28]="x" with[30,34] {[35,36] name[37,41] :[41,42] string[43,48|44,47]="val" }[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ImportDeclaration[0,51] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,20]
      local: Identifier[18,20] name="ns"
    source: Literal[26,29] value="x" raw="\"x\""
    attributes: ImportAttribute[37,48]
      key: Identifier[37,41] name="attr"
      value: Literal[43,48] value="val" raw="\"val\""
```

## prints {"mode":"beautify"}: code

```
import defer * as ns from "x" with { attr: "val" };
```

## prints {"mode":"minify"}: code

```
import defer*as ns from"x"with{attr:"val"};
```

## prints {"mode":"copy"}: code

```
import defer * as ns from "x" with { attr: "val" };

```
