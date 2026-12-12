## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] ([8,9] name[9,10] ,[10,11] name[11,12] )[12,13] =>[13,15] {[15,16] ;[16,17] if[17,19] ([19,20] {[20,21] }[21,22] .[22,23] name[23,24] )[24,25] return[25,31] num[32,33] ;[33,34] if[34,36] ([36,37] name[37,38] )[38,39] return[39,45] num[46,47] ;[47,48] return[48,54] num[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: VariableDeclaration[0,57] kind="const"
    declarations: VariableDeclarator[6,57]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,57]
        params[0]: Identifier[9,10] name="a"
        params[1]: Identifier[11,12] name="b"
        body: BlockStatement[15,57]
          body[0]: EmptyStatement[16,17]
          body[1]: IfStatement[17,34]
            test: MemberExpression[20,24]
              object: ObjectExpression[20,22]
              property: Identifier[23,24] name="x"
            consequent: ReturnStatement[25,34]
              argument: Literal[32,33] value=1 raw="1"
          body[2]: IfStatement[34,48]
            test: Identifier[37,38] name="b"
            consequent: ReturnStatement[39,48]
              argument: Literal[46,47] value=2 raw="2"
          body[3]: ReturnStatement[48,56]
            argument: Literal[55,56] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const f =
  (a, b) => {
    if ({}.x) return 1;
    if (b) return 2;
    return 3;
  };
```

## prints {"mode":"minify"}: code

```
const f=(a,b)=>{if({}.x)return 1;if(b)return 2;return 3};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
const f=(r,n)=>n?2:3;
```

## prints {"mode":"copy"}: code

```
const f=(a,b)=>{;if({}.x)return 1;if(b)return 2;return 3}
```
