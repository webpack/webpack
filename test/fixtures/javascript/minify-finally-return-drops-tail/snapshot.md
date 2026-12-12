## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] try[14,17] {[17,18] if[18,20] ([20,21] name[21,22] )[22,23] throw[23,28] num[29,30] }[30,31] finally[31,38] {[38,39] return[39,45] num[46,47] }[47,48] return[48,54] num[55,56] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="e"
    body: BlockStatement[13,57]
      body[0]: TryStatement[14,48]
        block: BlockStatement[17,31]
          body: IfStatement[18,30]
            test: Identifier[21,22] name="e"
            consequent: ThrowStatement[23,30]
              argument: Literal[29,30] value=1 raw="1"
        finalizer: BlockStatement[38,48]
          body: ReturnStatement[39,47]
            argument: Literal[46,47] value=2 raw="2"
      body[1]: ReturnStatement[48,56]
        argument: Literal[55,56] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(e) {
  try {
    if (e) throw 1;
  } finally {
    return 2;
  }
  return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(e){try{if(e)throw 1}finally{return 2}return 2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e){try{if(e)throw 1}finally{return 2}}
```

## prints {"mode":"copy"}: code

```
function f(e){try{if(e)throw 1}finally{return 2}return 2}

```
