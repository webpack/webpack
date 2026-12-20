## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] name[19,20] ([20,21] )[21,22] {[23,24] return[25,31] new[32,35] ([36,37] class[37,42] {[43,44] name[45,46] ([46,47] )[47,48] {[49,50] return[51,57] name[58,62] ([62,63] string[63,73|64,72]="typeof f" )[73,74] }[75,76] }[77,78] )[78,79] ([79,80] )[80,81] .[81,82] name[82,83] ([83,84] )[84,85] }[86,87] )[87,88] ([88,89] )[89,90] ;[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: ExpressionStatement[0,91]
    expression: AssignmentExpression[0,90] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,90]
        callee: FunctionExpression[10,87]
          id: Identifier[19,20] name="f"
          body: BlockStatement[23,87]
            body: ReturnStatement[25,85]
              argument: CallExpression[32,85]
                callee: MemberExpression[32,83]
                  object: NewExpression[32,81]
                    callee: ClassExpression[37,78]
                      body: ClassBody[43,78]
                        body: MethodDefinition[45,76] kind="method"
                          key: Identifier[45,46] name="m"
                          value: FunctionExpression[46,76]
                            body: BlockStatement[49,76]
                              body: ReturnStatement[51,74]
                                argument: CallExpression[58,74]
                                  callee: Identifier[58,62] name="eval"
                                  arguments: Literal[63,73] value="typeof f" raw="\"typeof f\""
                  property: Identifier[82,83] name="m"
```

## prints {"mode":"beautify"}: code

```
result =
  function f() {
    return (
      new class {
        m() {
          return eval("typeof f");
        }
      }()
    ).m();
  }();
```

## prints {"mode":"minify"}: code

```
result=function f(){return(new class{m(){return eval("typeof f")}}).m()}();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
result=function f(){return(new class{m(){return eval("typeof f")}}).m()}();
```

## prints {"mode":"copy"}: code

```
result = (function f() { return new (class { m() { return eval("typeof f") } })().m() })();
```
