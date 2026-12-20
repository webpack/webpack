## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] var[24,27] name[28,29] =[30,31] [[32,33] ][33,34] ;[34,35] try[36,39] {[40,41] throw[42,47] num[48,49] }[50,51] catch[52,57] ([58,59] name[59,60] )[60,61] {[62,63] try[64,67] {[68,69] throw[70,75] num[76,77] }[78,79] catch[80,85] ([86,87] name[87,88] )[88,89] {[90,91] name[92,93] .[93,94] name[94,98] ([98,99] name[99,100] ,[100,101] name[102,103] )[103,104] }[105,106] }[107,108] return[109,115] name[116,117] .[117,118] name[118,122] ([122,123] )[123,124] }[125,126] )[126,127] ([127,128] )[128,129] ;[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExpressionStatement[0,130]
    expression: AssignmentExpression[0,129] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,129]
        callee: FunctionExpression[10,126]
          body: BlockStatement[22,126]
            body[0]: VariableDeclaration[24,35] kind="var"
              declarations: VariableDeclarator[28,34]
                id: Identifier[28,29] name="o"
                init: ArrayExpression[32,34]
            body[1]: TryStatement[36,108]
              block: BlockStatement[40,51]
                body: ThrowStatement[42,49]
                  argument: Literal[48,49] value=1 raw="1"
              handler: CatchClause[52,108]
                param: Identifier[59,60] name="e"
                body: BlockStatement[62,108]
                  body: TryStatement[64,106]
                    block: BlockStatement[68,79]
                      body: ThrowStatement[70,77]
                        argument: Literal[76,77] value=2 raw="2"
                    handler: CatchClause[80,106]
                      param: Identifier[87,88] name="f"
                      body: BlockStatement[90,106]
                        body: ExpressionStatement[92,104]
                          expression: CallExpression[92,104]
                            callee: MemberExpression[92,98]
                              object: Identifier[92,93] name="o"
                              property: Identifier[94,98] name="push"
                            arguments[0]: Identifier[99,100] name="e"
                            arguments[1]: Identifier[102,103] name="f"
            body[2]: ReturnStatement[109,124]
              argument: CallExpression[116,124]
                callee: MemberExpression[116,122]
                  object: Identifier[116,117] name="o"
                  property: Identifier[118,122] name="join"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    var o = [];
    try {
      throw 1;
    } catch (e) {
      try {
        throw 2;
      } catch (f) {
        o.push(e, f);
      }
    }
    return o.join();
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){var o=[];try{throw 1}catch(e){try{throw 2}catch(f){o.push(e,f)}}return o.join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){var t=[];try{throw 1}catch(r){try{throw 2}catch(o){t.push(r,o)}}return t.join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){var t=[];try{throw 1}catch(r){try{throw 2}catch(o){t.push(r,o)}}return t.join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){var t=[];try{throw 1}catch(r){try{throw 2}catch(o){t.push(r,o)}}return t.join()}();
```

## prints {"mode":"copy"}: code

```
result = (function () { var o = []; try { throw 1 } catch (e) { try { throw 2 } catch (f) { o.push(e, f) } } return o.join() })();
```
