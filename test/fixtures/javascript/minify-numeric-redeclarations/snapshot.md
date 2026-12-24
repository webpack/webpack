## tokenizes: tokens

```
name[9,16] .[16,17] name[17,20] ([20,21] function[21,29] ([29,30] )[30,31] {[32,33] var[46,49] name[50,51] =[52,53] num[54,55] ,[55,56] name[57,58] =[59,60] num[61,62] ,[62,63] name[64,65] =[66,67] num[68,69] ;[69,70] var[83,86] name[87,88] =[89,90] name[91,92] ++/--[92,94] ,[94,95] name[96,97] =[98,99] name[100,101] _=[102,104] name[105,106] ;[106,107] return[120,126] function[127,135] ([135,136] )[136,137] {[138,139] return[156,162] name[163,164] ;[164,165] }[178,179] ([179,180] )[180,181] +/-[182,183] name[184,185] ;[185,186] }[195,196] ([196,197] )[197,198] )[198,199] ;[199,200] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body: ExpressionStatement[9,200]
    expression: CallExpression[9,199]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments: CallExpression[21,198]
        callee: FunctionExpression[21,196]
          body: BlockStatement[32,196]
            body[0]: VariableDeclaration[46,70] kind="var"
              declarations[0]: VariableDeclarator[50,55]
                id: Identifier[50,51] name="a"
                init: Literal[54,55] value=1 raw="1"
              declarations[1]: VariableDeclarator[57,62]
                id: Identifier[57,58] name="b"
                init: Literal[61,62] value=2 raw="2"
              declarations[2]: VariableDeclarator[64,69]
                id: Identifier[64,65] name="c"
                init: Literal[68,69] value=3 raw="3"
            body[1]: VariableDeclaration[83,107] kind="var"
              declarations[0]: VariableDeclarator[87,94]
                id: Identifier[87,88] name="a"
                init: UpdateExpression[91,94] operator="++"
                  argument: Identifier[91,92] name="c"
              declarations[1]: VariableDeclarator[96,106]
                id: Identifier[96,97] name="b"
                init: AssignmentExpression[100,106] operator="/="
                  left: Identifier[100,101] name="b"
                  right: Identifier[105,106] name="a"
            body[2]: ReturnStatement[120,186]
              argument: BinaryExpression[127,185] operator="+"
                left: CallExpression[127,181]
                  callee: FunctionExpression[127,179]
                    body: BlockStatement[138,179]
                      body: ReturnStatement[156,165]
                        argument: Identifier[163,164] name="a"
                right: Identifier[184,185] name="b"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var a = 1, b = 2, c = 3;
    var a = c++, b = b /= a;
    return function () {
        return a;
      }() +
      b;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var a=1,b=2,c=3;var a=c++,b=b/=a;return function(){return a}()+b}());
```

## prints {"compress":{"defaults":false,"collapse_vars":true,"inline":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
console.log(function(){var a=1,b=2,c=3;var a=c++,b=b/=a;return a+b}());
```

## prints {"mode":"copy"}: code

```

        console.log(function() {
            var a = 1, b = 2, c = 3;
            var a = c++, b = b /= a;
            return function() {
                return a;
            }() + b;
        }());
    
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":true,"module":false}: code

```
console.log(function(){var n=1,a=2,r=3,n=r++,a=a/=n;return n+a}());
```
