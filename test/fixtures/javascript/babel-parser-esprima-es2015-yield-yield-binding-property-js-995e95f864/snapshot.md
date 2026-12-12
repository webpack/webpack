## tokenizes: tokens

```
var[0,3] {[4,5] name[6,11] :[11,12] name[13,14] }[15,16] =[17,18] name[19,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: ObjectPattern[4,16]
        properties: Property[6,14] kind="init"
          key: Identifier[6,11] name="yield"
          value: Identifier[13,14] name="x"
      init: Identifier[19,22] name="foo"
```

## prints {"mode":"beautify"}: code

```
var { yield: x } = foo;
```

## prints {"mode":"minify"}: code

```
var{yield:x}=foo;
```

## prints {"mode":"copy"}: code

```
var { yield: x } = foo;

```
