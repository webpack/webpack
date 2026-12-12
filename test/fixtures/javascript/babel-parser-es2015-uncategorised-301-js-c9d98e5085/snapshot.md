## tokenizes: tokens

```
import[0,6] name[7,10] ,[10,11] *[12,13] name[14,16] name[17,20] name[21,25] string[26,31|27,30]="baz" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,32]
    specifiers[0]: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    specifiers[1]: ImportNamespaceSpecifier[12,20]
      local: Identifier[17,20] name="bar"
    source: Literal[26,31] value="baz" raw="'baz'"
```

## prints {"mode":"beautify"}: code

```
import foo, * as bar from "baz";
```

## prints {"mode":"minify"}: code

```
import foo,*as bar from"baz";
```

## prints {"mode":"copy"}: code

```
import foo, * as bar from 'baz';
```
