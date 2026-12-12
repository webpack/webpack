## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] privateId[7,9|8,9]="x" ;[9,10] name[10,16] {[16,17] privateId[17,19|18,19]="x" in[20,22] {[22,23] }[23,24] ;[24,25] privateId[25,27|26,27]="x" in[28,30] [[30,31] ][31,32] }[32,33] }[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ClassExpression[1,34]
      body: ClassBody[6,34]
        body[0]: PropertyDefinition[7,10]
          key: PrivateIdentifier[7,9] name="x"
        body[1]: StaticBlock[10,33]
          body[0]: ExpressionStatement[17,25]
            expression: BinaryExpression[17,24] operator="in"
              left: PrivateIdentifier[17,19] name="x"
              right: ObjectExpression[22,24]
          body[1]: ExpressionStatement[25,32]
            expression: BinaryExpression[25,32] operator="in"
              left: PrivateIdentifier[25,27] name="x"
              right: ArrayExpression[30,32]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #x;
    static {
      #x in {};
      #x in [];
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#x;static{#x in{};#x in[]}});
```

## prints {"mode":"copy"}: code

```
(class{#x;static{#x in{};#x in[]}})
```
