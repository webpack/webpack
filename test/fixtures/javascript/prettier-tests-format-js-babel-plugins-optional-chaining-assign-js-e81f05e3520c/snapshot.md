## tokenizes: tokens

```
comment[0,106|2,104|0,2]/* name[108,109] ?.[109,111] name[111,115] =[116,117] num[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body: ExpressionStatement[108,119]
    expression: AssignmentExpression[108,119] operator="="
      left: ChainExpression[108,115]
        expression: MemberExpression[108,115] optional
          object: Identifier[108,109] name="x"
          property: Identifier[111,115] name="prop"
      right: Literal[118,119] value=2 raw="2"
```

## parses: errors

```
warning[108,109]:invalid-lhs-optional-chaining
```

## prints {"mode":"beautify"}: code

```
throws: Optional chaining cannot appear in left-hand side (5:0)
```
