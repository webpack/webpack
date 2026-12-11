## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] name[14,17] {[17,18] name[18,19] }[19,20] =[20,21] {[21,22] }[22,23] }[23,24] }[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ClassExpression[1,25]
      body: ClassBody[6,25]
        body: StaticBlock[7,24]
          body: VariableDeclaration[14,23] kind="let"
            declarations: VariableDeclarator[17,23]
              id: ObjectPattern[17,20]
                properties: Property[18,19] shorthand kind="init"
                  key: Identifier[18,19] name="a"
                  value: Identifier[18,19] name="a"
              init: ObjectExpression[21,23]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      let { a } = {};
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{let{a}={}}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{});
```

## prints {"mode":"copy"}: code

```
(class{static{let{a}={}}})
```
