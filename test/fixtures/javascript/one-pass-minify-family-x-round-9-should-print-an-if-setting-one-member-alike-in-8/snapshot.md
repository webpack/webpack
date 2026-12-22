## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] ([22,23] name[23,24] .[24,25] name[25,26] =[26,27] name[27,28] )[28,29] ?[29,30] num[30,31] :[31,32] num[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,34]
      body: ReturnStatement[16,33]
        argument: ConditionalExpression[22,33]
          test: AssignmentExpression[23,28] operator="="
            left: MemberExpression[23,26]
              object: Identifier[23,24] name="o"
              property: Identifier[25,26] name="a"
            right: Identifier[27,28] name="t"
          consequent: Literal[30,31] value=1 raw="1"
          alternate: Literal[32,33] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  return (o.a = t) ? 1 : 2;
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){return(o.a=t)?1:2}
```

## prints {"mode":"copy"}: code

```
function f(t,o){return(o.a=t)?1:2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){return(o.a=t)?1:2}
```
