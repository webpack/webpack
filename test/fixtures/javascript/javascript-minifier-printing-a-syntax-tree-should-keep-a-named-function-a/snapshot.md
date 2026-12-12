## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] name[19,20] ([20,21] )[21,22] {[23,24] return[25,31] class[32,37] {[38,39] name[40,46] name[47,52] =[53,54] name[55,59] ([59,60] string[60,70|61,69]="typeof f" )[70,71] }[72,73] }[74,75] )[75,76] ([76,77] )[77,78] .[78,79] name[79,84] ;[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ExpressionStatement[0,85]
    expression: AssignmentExpression[0,84] operator="="
      left: Identifier[0,6] name="result"
      right: MemberExpression[9,84]
        object: CallExpression[9,78]
          callee: FunctionExpression[10,75]
            id: Identifier[19,20] name="f"
            body: BlockStatement[23,75]
              body: ReturnStatement[25,73]
                argument: ClassExpression[32,73]
                  body: ClassBody[38,73]
                    body: PropertyDefinition[40,71] static
                      key: Identifier[47,52] name="value"
                      value: CallExpression[55,71]
                        callee: Identifier[55,59] name="eval"
                        arguments: Literal[60,70] value="typeof f" raw="\"typeof f\""
        property: Identifier[79,84] name="value"
```

## prints {"mode":"beautify"}: code

```
result =
  function f() {
    return class {
      static value=eval("typeof f");
    };
  }()
    .value;
```

## prints {"mode":"minify"}: code

```
result=function f(){return class{static value=eval("typeof f")}}().value;
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
result=function f(){return class{static value=eval("typeof f")}}().value;
```

## prints {"mode":"copy"}: code

```
result = (function f() { return class { static value = eval("typeof f") } })().value;
```
