## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] privateId[7,9|8,9]="x" ;[9,10] name[10,16] {[16,17] privateId[17,19|18,19]="x" in[20,22] null[23,27] }[27,28] }[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ClassExpression[1,29]
      body: ClassBody[6,29]
        body[0]: PropertyDefinition[7,10]
          key: PrivateIdentifier[7,9] name="x"
        body[1]: StaticBlock[10,28]
          body: ExpressionStatement[17,27]
            expression: BinaryExpression[17,27] operator="in"
              left: PrivateIdentifier[17,19] name="x"
              right: Literal[23,27] raw="null"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #x;
    static {
      #x in null;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#x;static{#x in null}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{#x;static{#x in null}});
```

## prints {"mode":"copy"}: code

```
(class{#x;static{#x in null}})
```
