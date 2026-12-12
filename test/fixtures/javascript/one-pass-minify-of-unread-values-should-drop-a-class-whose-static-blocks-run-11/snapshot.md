## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] if[14,16] ([16,17] num[17,18] )[18,19] ;[19,20] }[20,21] }[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ClassExpression[1,22]
      body: ClassBody[6,22]
        body: StaticBlock[7,21]
          body: IfStatement[14,20]
            test: Literal[17,18] value=1 raw="1"
            consequent: EmptyStatement[19,20]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      if (1) ;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{if(1);}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{});
```

## prints {"mode":"copy"}: code

```
(class{static{if(1);}})
```
