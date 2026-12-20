## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,16] name[17,21] string[22,25|23,24]="a" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,26]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportNamespaceSpecifier[10,16]
      local: Identifier[15,16] name="b"
    source: Literal[22,25] value="a" raw="'a'"
```

## prints {"mode":"beautify"}: code

```
import a, * as b from "a";
```

## prints {"mode":"minify"}: code

```
import a,*as b from"a";
```

## prints {"mode":"copy"}: code

```
import a, * as b from 'a';

```
