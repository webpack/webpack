## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] if[12,14] ([15,16] true[16,20] )[20,21] if[26,28] ([29,30] true[30,34] )[34,35] if[42,44] ([45,46] true[46,50] )[50,51] if[60,62] ([63,64] true[64,68] )[68,69] name[80,97] =[98,99] comment[100,113|102,113|100,102]// ([124,125] name[125,135] +/-[136,137] name[138,165] )[165,166] .[166,167] name[167,173] ([173,174] )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body: IfStatement[0,176]
    test: Literal[4,8] value=true raw="true"
    consequent: IfStatement[12,176]
      test: Literal[16,20] value=true raw="true"
      consequent: IfStatement[26,176]
        test: Literal[30,34] value=true raw="true"
        consequent: IfStatement[42,176]
          test: Literal[46,50] value=true raw="true"
          consequent: IfStatement[60,176]
            test: Literal[64,68] value=true raw="true"
            consequent: ExpressionStatement[80,176]
              expression: AssignmentExpression[80,175] operator="="
                left: Identifier[80,97] name="longVariableName1"
                right: CallExpression[124,175]
                  callee: MemberExpression[124,173]
                    object: BinaryExpression[125,165] operator="+"
                      left: Identifier[125,135] name="variable01"
                      right: Identifier[138,165] name="veryLongVariableNameNumber2"
                    property: Identifier[167,173] name="method"
```

## prints {"mode":"beautify"}: code

```
if (true) if (true) if (true) if (true) if (true) longVariableName1 =
  (variable01 + veryLongVariableNameNumber2).method();
```

## prints {"mode":"minify"}: code

```
if(true)if(true)if(true)if(true)if(true)longVariableName1=(variable01+veryLongVariableNameNumber2).method();
```

## prints {"mode":"copy"}: code

```
if (true)
  if (true)
    if (true)
      if (true)
        if (true)
          longVariableName1 = // @ts-ignore
          (variable01 + veryLongVariableNameNumber2).method();

```
