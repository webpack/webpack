## tokenizes: tokens

```
name[0,10] .[10,11] name[11,18] =[19,20] {[21,22] name[23,27] ([27,28] name[28,33] ,[33,34] name[35,41] )[41,42] {[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,62] ,[62,63] name[64,70] )[70,71] ;[71,72] }[73,74] }[75,76] ;[76,77] name[78,88] .[88,89] name[89,93] =[94,95] function[96,104] ([105,106] )[106,107] {[108,109] name[110,117] .[117,118] name[118,121] ([121,122] string[122,128|123,127]="mark" )[128,129] ;[129,130] return[131,137] string[138,149|139,148]="different" ;[149,150] }[151,152] ;[152,153] name[154,161] .[161,162] name[162,166] ([166,167] string[167,170|168,169]="a" ,[170,171] string[172,175|173,174]="a" )[175,176] ;[176,177] name[178,185] .[185,186] name[186,190] ([190,191] string[191,194|192,193]="b" ,[194,195] string[196,199|197,198]="b" )[199,200] ;[200,201] name[202,209] .[209,210] name[210,214] ([214,215] name[215,219] ([219,220] )[220,221] ,[221,222] string[223,234|224,233]="different" )[234,235] ;[235,236] name[237,244] .[244,245] name[245,249] ([249,250] string[250,253|251,252]="a" ,[253,254] string[255,258|256,257]="b" )[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: ExpressionStatement[0,77]
    expression: AssignmentExpression[0,76] operator="="
      left: MemberExpression[0,18]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,18] name="inspect"
      right: ObjectExpression[21,76]
        properties: Property[23,74] method kind="init"
          key: Identifier[23,27] name="same"
          value: FunctionExpression[27,74]
            params[0]: Identifier[28,33] name="first"
            params[1]: Identifier[35,41] name="second"
            body: BlockStatement[43,74]
              body: ExpressionStatement[45,72]
                expression: CallExpression[45,71]
                  callee: MemberExpression[45,56]
                    object: Identifier[45,52] name="console"
                    property: Identifier[53,56] name="log"
                  arguments[0]: Identifier[57,62] name="first"
                  arguments[1]: Identifier[64,70] name="second"
  body[1]: ExpressionStatement[78,153]
    expression: AssignmentExpression[78,152] operator="="
      left: MemberExpression[78,93]
        object: Identifier[78,88] name="globalThis"
        property: Identifier[89,93] name="mark"
      right: FunctionExpression[96,152]
        body: BlockStatement[108,152]
          body[0]: ExpressionStatement[110,130]
            expression: CallExpression[110,129]
              callee: MemberExpression[110,121]
                object: Identifier[110,117] name="console"
                property: Identifier[118,121] name="log"
              arguments: Literal[122,128] value="mark" raw="\"mark\""
          body[1]: ReturnStatement[131,150]
            argument: Literal[138,149] value="different" raw="\"different\""
  body[2]: ExpressionStatement[154,177]
    expression: CallExpression[154,176]
      callee: MemberExpression[154,166]
        object: Identifier[154,161] name="inspect"
        property: Identifier[162,166] name="same"
      arguments[0]: Literal[167,170] value="a" raw="\"a\""
      arguments[1]: Literal[172,175] value="a" raw="\"a\""
  body[3]: ExpressionStatement[178,201]
    expression: CallExpression[178,200]
      callee: MemberExpression[178,190]
        object: Identifier[178,185] name="inspect"
        property: Identifier[186,190] name="same"
      arguments[0]: Literal[191,194] value="b" raw="\"b\""
      arguments[1]: Literal[196,199] value="b" raw="\"b\""
  body[4]: ExpressionStatement[202,236]
    expression: CallExpression[202,235]
      callee: MemberExpression[202,214]
        object: Identifier[202,209] name="inspect"
        property: Identifier[210,214] name="same"
      arguments[0]: CallExpression[215,221]
        callee: Identifier[215,219] name="mark"
      arguments[1]: Literal[223,234] value="different" raw="\"different\""
  body[5]: ExpressionStatement[237,260]
    expression: CallExpression[237,259]
      callee: MemberExpression[237,249]
        object: Identifier[237,244] name="inspect"
        property: Identifier[245,249] name="same"
      arguments[0]: Literal[250,253] value="a" raw="\"a\""
      arguments[1]: Literal[255,258] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
globalThis.inspect = {
  same(first, second) {
    console.log(first, second);
  },
};
globalThis.mark = function () {
  console.log("mark");
  return "different";
};
inspect.same("a", "a");
inspect.same("b", "b");
inspect.same(mark(), "different");
inspect.same("a", "b");
```

## prints {"mode":"minify"}: code

```
globalThis.inspect={same(first,second){console.log(first,second)}};globalThis.mark=function(){console.log("mark");return"different"};inspect.same("a","a");inspect.same("b","b");inspect.same(mark(),"different");inspect.same("a","b");
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
globalThis.inspect={same(first,second){console.log(first,second)}},globalThis.mark=function(){return console.log(`mark`),`different`};inspect.same(`a`,`a`);inspect.same(`b`,`b`);inspect.same(mark(),`different`);inspect.same(`a`,`b`);
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
globalThis.inspect={same(first,second){console.log(first,second)}};globalThis.mark=function(){console.log("mark");return"different"};inspect.same("a","a");inspect.same("b","b");inspect.same(mark(),"different");inspect.same("a","b");
```

## prints {"mode":"copy"}: code

```
globalThis.inspect = { same(first, second) { console.log(first, second); } };
globalThis.mark = function () { console.log("mark"); return "different"; };
inspect.same("a", "a");
inspect.same("b", "b");
inspect.same(mark(), "different");
inspect.same("a", "b");

```
