## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,17] name[18,22] string[23,28|24,27]="./a" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,29]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportNamespaceSpecifier[10,17]
      local: Identifier[15,17] name="ns"
    source: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import a, * as ns from "./a";
```

## prints {"mode":"minify"}: code

```
import a,*as ns from"./a";
```
