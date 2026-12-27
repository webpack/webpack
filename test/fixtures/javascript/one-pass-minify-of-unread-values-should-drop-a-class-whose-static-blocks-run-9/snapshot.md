## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] name[14,17] name[18,19] =[19,20] name[20,21] }[21,22] }[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ClassExpression[1,23]
      body: ClassBody[6,23]
        body: StaticBlock[7,22]
          body: VariableDeclaration[14,21] kind="let"
            declarations: VariableDeclarator[18,21]
              id: Identifier[18,19] name="a"
              init: Identifier[20,21] name="b"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      let a = b;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{let a=b}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{static{b}});
```

## prints {"mode":"copy"}: code

```
(class{static{let a=b}})
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"staticEffects"}}: code

```
b;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"staticEffects"}}: check

```
{"profiles":170,"actualScript":85,"actualModule":85,"recovered":true}
```
