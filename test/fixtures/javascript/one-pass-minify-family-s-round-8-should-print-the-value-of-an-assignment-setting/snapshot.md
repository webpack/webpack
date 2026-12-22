## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] ([22,23] name[23,24] =[24,25] name[25,26] =[26,27] [[27,28] num[28,29] ][29,30] )[30,31] .[31,32] name[32,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="i"
    body: BlockStatement[15,39]
      body: ReturnStatement[16,38]
        argument: MemberExpression[22,38]
          object: AssignmentExpression[23,30] operator="="
            left: Identifier[23,24] name="o"
            right: AssignmentExpression[25,30] operator="="
              left: Identifier[25,26] name="i"
              right: ArrayExpression[27,30]
                elements: Literal[28,29] value=1 raw="1"
          property: Identifier[32,38] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(o, i) {
  return (o = i = [1]).length;
}
```

## prints {"mode":"minify"}: code

```
function f(o,i){return(o=i=[1]).length}
```

## prints {"mode":"copy"}: code

```
function f(o,i){return(o=i=[1]).length}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,i){return[1].length}
```
