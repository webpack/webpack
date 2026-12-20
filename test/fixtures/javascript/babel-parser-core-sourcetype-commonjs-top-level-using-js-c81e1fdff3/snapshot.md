## tokenizes: tokens

```
name[0,5] name[6,9] =[10,11] null[12,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,17] kind="using"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,9] name="foo"
      init: Literal[12,16] raw="null"
```

## prints {"mode":"beautify"}: code

```
using foo = null;
```

## prints {"mode":"minify"}: code

```
using foo=null;
```

## prints {"mode":"copy"}: code

```
using foo = null;

```
