## tokenizes: tokens

```
comment[0,48|2,48|0,2]// function[50,58] name[59,62] ([62,63] )[63,64] {[65,66] }[66,67] function[69,77] *[77,78] name[79,86] ([86,87] )[87,88] {[89,90] return[95,101] name[102,107] name[108,111] ([111,112] )[112,113] ;[113,114] }[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[50,67]
    id: Identifier[59,62] name="get"
    body: BlockStatement[65,67]
  body[1]: FunctionDeclaration[69,116] generator
    id: Identifier[79,86] name="getData"
    body: BlockStatement[89,116]
      body: ReturnStatement[95,114]
        argument: YieldExpression[102,113]
          argument: CallExpression[108,113]
            callee: Identifier[108,111] name="get"
```

## prints {"mode":"beautify"}: code

```
function get() {}

function* getData() {
  return yield get();
}
```

## prints {"mode":"minify"}: code

```
function get(){}function*getData(){return yield get()}
```

## prints {"mode":"copy"}: code

```
// https://github.com/meriyah/meriyah/issues/164

function get() {}

function* getData() {
    return yield get();
}

```
