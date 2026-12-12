## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] privateId[7,9|8,9]="x" ;[9,10] name[10,16] {[16,17] privateId[17,19|18,19]="x" in[20,22] name[23,24] }[24,25] }[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: ClassExpression[1,26]
      body: ClassBody[6,26]
        body[0]: PropertyDefinition[7,10]
          key: PrivateIdentifier[7,9] name="x"
        body[1]: StaticBlock[10,25]
          body: ExpressionStatement[17,24]
            expression: BinaryExpression[17,24] operator="in"
              left: PrivateIdentifier[17,19] name="x"
              right: Identifier[23,24] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #x;
    static {
      #x in a;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#x;static{#x in a}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{#x;static{#x in a}});
```

## prints {"mode":"copy"}: code

```
(class{#x;static{#x in a}})
```
