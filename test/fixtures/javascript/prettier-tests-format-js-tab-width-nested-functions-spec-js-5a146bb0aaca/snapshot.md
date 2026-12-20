## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] {[16,17] }[17,18] ;[18,19] function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] return[38,44] function[45,53] name[54,55] ([55,56] )[56,57] {[58,59] return[64,70] ([71,72] )[72,73] =>[74,76] {[77,78] return[85,91] function[92,100] ([100,101] )[101,102] {[103,104] return[113,119] name[120,121] ;[121,122] }[129,130] }[135,136] }[139,140] }[141,142] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,7] name="c"
      init: ArrowFunctionExpression[10,18]
        body: BlockStatement[16,18]
  body[1]: FunctionDeclaration[21,142]
    id: Identifier[30,31] name="a"
    body: BlockStatement[34,142]
      body: ReturnStatement[38,140]
        argument: FunctionExpression[45,140]
          id: Identifier[54,55] name="b"
          body: BlockStatement[58,140]
            body: ReturnStatement[64,136]
              argument: ArrowFunctionExpression[71,136]
                body: BlockStatement[77,136]
                  body: ReturnStatement[85,130]
                    argument: FunctionExpression[92,130]
                      body: BlockStatement[103,130]
                        body: ReturnStatement[113,122]
                          argument: Identifier[120,121] name="c"
```

## prints {"mode":"beautify"}: code

```
const c = () => {};

function a() {
  return function b() {
    return () => function () {
      return c;
    };
  };
}
```

## prints {"mode":"minify"}: code

```
const c=()=>{};function a(){return function b(){return()=>function(){return c}}}
```

## prints {"mode":"copy"}: code

```
const c = () => {};

function a() {
  return function b() {
    return () => {
      return function() {
        return c;
      }
    }
  }
}

```
