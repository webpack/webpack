## tokenizes: tokens

```
const[0,5] {[6,7] name[8,13] =[14,15] true[16,20] }[21,22] =[23,24] name[25,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,29] kind="const"
    declarations: VariableDeclarator[6,28]
      id: ObjectPattern[6,22]
        properties: Property[8,20] shorthand kind="init"
          key: Identifier[8,13] name="async"
          value: AssignmentPattern[8,20]
            left: Identifier[8,13] name="async"
            right: Literal[16,20] value=true raw="true"
      init: Identifier[25,28] name="foo"
```

## prints {"mode":"beautify"}: code

```
const { async = true } = foo;
```

## prints {"mode":"minify"}: code

```
const{async=true}=foo;
```

## prints {"mode":"copy"}: code

```
const { async = true } = foo;

```
