## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] ([22,23] name[23,28] name[29,30] ([30,31] )[31,32] )[32,33] .[33,34] name[34,40] }[41,42] name[43,48] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] name[66,75] ([75,76] ([81,82] name[82,87] name[88,94] .[94,95] name[95,104] .[104,105] name[105,111] ([111,112] )[112,113] )[113,114] .[114,115] name[115,121] ([121,122] +/-[122,123] num[123,124] )[124,125] )[128,129] ;[129,130] }[131,132] function[133,141] *[142,143] name[143,145] ([145,146] )[146,147] {[147,148] !/~[151,152] ([152,153] name[153,158] name[159,160] )[160,161] ;[161,162] }[163,164] name[165,170] function[171,179] name[180,182] ([182,183] )[183,184] {[185,186] name[189,190] =[191,192] !/~[193,194] name[194,199] name[200,201] ([201,202] )[202,203] ;[203,204] }[205,206] name[207,212] ([213,214] )[214,215] =>[216,218] {[219,220] new[223,226] name[227,228] ([228,229] name[229,234] name[235,236] )[236,237] ;[237,238] name[241,244] [[244,245] name[245,250] name[251,252] ][252,253] ;[253,254] }[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: FunctionDeclaration[0,42] async
    id: Identifier[15,17] name="f1"
    body: BlockStatement[20,42]
      body: ExpressionStatement[22,40]
        expression: MemberExpression[22,40]
          object: AwaitExpression[23,32]
            argument: CallExpression[29,32]
              callee: Identifier[29,30] name="f"
          property: Identifier[34,40] name="length"
  body[1]: FunctionDeclaration[43,132] async
    id: Identifier[58,59] name="g"
    body: BlockStatement[62,132]
      body: ExpressionStatement[66,130]
        expression: CallExpression[66,129]
          callee: Identifier[66,75] name="invariant"
          arguments: CallExpression[81,125]
            callee: MemberExpression[81,121]
              object: AwaitExpression[82,113]
                argument: CallExpression[88,113]
                  callee: MemberExpression[88,111]
                    object: MemberExpression[88,104]
                      object: Identifier[88,94] name="driver"
                      property: Identifier[95,104] name="navigator"
                    property: Identifier[105,111] name="getUrl"
              property: Identifier[115,121] name="substr"
            arguments: UnaryExpression[122,124] prefix operator="-"
              argument: Literal[123,124] value=7 raw="7"
  body[2]: FunctionDeclaration[133,164] generator
    id: Identifier[143,145] name="f2"
    body: BlockStatement[147,164]
      body: ExpressionStatement[151,162]
        expression: UnaryExpression[151,161] prefix operator="!"
          argument: YieldExpression[153,160]
            argument: Identifier[159,160] name="a"
  body[3]: FunctionDeclaration[165,206] async
    id: Identifier[180,182] name="f3"
    body: BlockStatement[185,206]
      body: ExpressionStatement[189,204]
        expression: AssignmentExpression[189,203] operator="="
          left: Identifier[189,190] name="a"
          right: UnaryExpression[193,203] prefix operator="!"
            argument: AwaitExpression[194,203]
              argument: CallExpression[200,203]
                callee: Identifier[200,201] name="f"
  body[4]: ExpressionStatement[207,256]
    expression: ArrowFunctionExpression[207,256] async
      body: BlockStatement[219,256]
        body[0]: ExpressionStatement[223,238]
          expression: NewExpression[223,237]
            callee: Identifier[227,228] name="A"
            arguments: AwaitExpression[229,236]
              argument: Identifier[235,236] name="x"
        body[1]: ExpressionStatement[241,254]
          expression: MemberExpression[241,253] computed
            object: Identifier[241,244] name="obj"
            property: AwaitExpression[245,252]
              argument: Identifier[251,252] name="x"
```

## prints {"mode":"beautify"}: code

```
async function f1() {
  (await f()).length;
}
async function g() {
  invariant((await driver.navigator.getUrl()).substr(-7));
}
function* f2() {
  !(yield a);
}
async function f3() {
  a = !await f();
}
async () => {
  new A(await x);
  obj[await x];
};
```

## prints {"mode":"minify"}: code

```
async function f1(){(await f()).length}async function g(){invariant((await driver.navigator.getUrl()).substr(-7))}function*f2(){!(yield a)}async function f3(){a=!await f()}async()=>{new A(await x);obj[await x]};
```

## prints {"mode":"copy"}: code

```
async function f1() { (await f()).length }
async function g() {
  invariant(
    (await driver.navigator.getUrl()).substr(-7)
  );
}
function *f2(){
  !(yield a);
}
async function f3() {
  a = !await f();
}
async () => {
  new A(await x);
  obj[await x];
}

```
