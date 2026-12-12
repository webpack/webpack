## tokenizes: tokens

```
name[0,1] =[1,2] function[2,10] name[11,12] ([12,13] )[13,14] {[14,15] return[15,21] ([21,22] name[22,23] =[23,24] num[24,25] ,[25,26] name[26,27] )[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[2,29]
        id: Identifier[11,12] name="f"
        body: BlockStatement[14,29]
          body: ReturnStatement[15,28]
            argument: SequenceExpression[22,27]
              expressions[0]: AssignmentExpression[22,25] operator="="
                left: Identifier[22,23] name="f"
                right: Literal[24,25] value=1 raw="1"
              expressions[1]: Identifier[26,27] name="f"
```

## prints {"mode":"beautify"}: code

```
x =
  function f() {
    return f = 1, f;
  };
```

## prints {"mode":"minify"}: code

```
x=function f(){return f=1,f};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=function f(){return f=1,f};
```

## prints {"mode":"copy"}: code

```
x=function f(){return(f=1,f)}
```
