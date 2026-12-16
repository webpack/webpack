## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] ,[20,21] name[21,27] )[27,28] {[28,29] return[29,35] name[36,40] ([40,41] )[41,42] ?[42,43] name[43,49] .[49,50] name[50,55] _=[55,57] num[57,58] :[58,59] name[59,65] .[65,66] name[66,71] _=[71,73] num[73,74] }[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[0,75]
    id: Identifier[9,15] name="assign"
    params[0]: Identifier[16,20] name="test"
    params[1]: Identifier[21,27] name="object"
    body: BlockStatement[28,75]
      body: ReturnStatement[29,74]
        argument: ConditionalExpression[36,74]
          test: CallExpression[36,42]
            callee: Identifier[36,40] name="test"
          consequent: AssignmentExpression[43,58] operator="+="
            left: MemberExpression[43,55]
              object: Identifier[43,49] name="object"
              property: Identifier[50,55] name="value"
            right: Literal[57,58] value=1 raw="1"
          alternate: AssignmentExpression[59,74] operator="+="
            left: MemberExpression[59,71]
              object: Identifier[59,65] name="object"
              property: Identifier[66,71] name="value"
            right: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function assign(test, object) {
  return test() ? object.value += 1 : object.value += 1;
}
```

## prints {"mode":"minify"}: code

```
function assign(test,object){return test()?object.value+=1:object.value+=1}
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
function assign(test,object){return test()?object.value+=1:object.value+=1}
```

## prints {"mode":"copy"}: code

```
function assign(test,object){return test()?object.value+=1:object.value+=1}

```
