## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] ([16,17] name[17,18] =[18,19] name[19,20] =[20,21] function[21,29] ([29,30] )[30,31] {[31,32] }[32,33] )[33,34] .[34,35] name[35,36] =[36,37] num[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="i"
    body: BlockStatement[15,39]
      body: ExpressionStatement[16,38]
        expression: AssignmentExpression[16,38] operator="="
          left: MemberExpression[16,36]
            object: AssignmentExpression[17,33] operator="="
              left: Identifier[17,18] name="o"
              right: AssignmentExpression[19,33] operator="="
                left: Identifier[19,20] name="i"
                right: FunctionExpression[21,33]
                  body: BlockStatement[31,33]
            property: Identifier[35,36] name="x"
          right: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(o, i) {
  (o = i = function () {}).x = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(o,i){(o=i=function(){}).x=1}
```

## prints {"mode":"copy"}: code

```
function f(o,i){(o=i=function(){}).x=1}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,i){(function(){}).x=1}
```
