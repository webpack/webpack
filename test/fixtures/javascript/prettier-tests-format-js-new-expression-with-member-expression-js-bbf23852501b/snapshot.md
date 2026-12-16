## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] )[22,23] {[24,25] comment[28,60|30,60|28,30]// if[63,65] ([66,67] true[67,71] )[71,72] {[73,74] this[79,83] .[83,84] name[84,122] =[123,124] new[125,128] this[129,133] .[133,134] name[134,141] ([141,142] ([149,150] name[150,157] ,[157,158] name[159,165] )[165,166] =>[167,169] {[170,171] comment[180,195|182,195|180,182]// }[202,203] )[208,209] ;[209,210] }[213,214] }[215,216] name[218,221] =[222,223] new[224,227] name[228,244] .[244,245] name[245,261] .[261,262] name[262,278] .[278,279] name[279,295] .[295,296] name[296,312] ([312,313] )[313,314] ;[314,315] new[316,319] name[320,336] .[336,337] name[337,353] .[353,354] name[354,370] .[370,371] name[371,387] .[387,388] name[388,404] ([404,405] )[405,406] ;[406,407] new[408,411] name[412,428] .[428,429] name[429,445] .[445,446] name[446,462] .[462,463] name[463,479] .[479,480] name[480,496] ([496,497] name[497,498] )[498,499] ;[499,500] name[501,504] =[505,506] name[507,523] .[523,524] name[524,540] .[540,541] name[541,557] .[557,558] name[558,574] .[574,575] name[575,591] ([591,592] )[592,593] ;[593,594] name[595,611] .[611,612] name[612,628] .[628,629] name[629,645] .[645,646] name[646,662] .[662,663] name[663,679] ([679,680] )[680,681] ;[681,682] name[683,699] .[699,700] name[700,716] .[716,717] name[717,733] .[733,734] name[734,750] .[750,751] name[751,767] ([767,768] name[768,769] )[769,770] ;[770,771] end=772
```

## parses: tree

```
Program[0,772] sourceType="module"
  body[0]: FunctionDeclaration[0,216]
    id: Identifier[9,21] name="functionName"
    body: BlockStatement[24,216]
      body: IfStatement[63,214]
        test: Literal[67,71] value=true raw="true"
        consequent: BlockStatement[73,214]
          body: ExpressionStatement[79,210]
            expression: AssignmentExpression[79,209] operator="="
              left: MemberExpression[79,122]
                object: ThisExpression[79,83]
                property: Identifier[84,122] name="_aVeryLongVariableNameToForceLineBreak"
              right: NewExpression[125,209]
                callee: MemberExpression[129,141]
                  object: ThisExpression[129,133]
                  property: Identifier[134,141] name="Promise"
                arguments: ArrowFunctionExpression[149,203]
                  params[0]: Identifier[150,157] name="resolve"
                  params[1]: Identifier[159,165] name="reject"
                  body: BlockStatement[170,203]
  body[1]: ExpressionStatement[218,315]
    expression: AssignmentExpression[218,314] operator="="
      left: Identifier[218,221] name="foo"
      right: NewExpression[224,314]
        callee: MemberExpression[228,312]
          object: MemberExpression[228,295]
            object: MemberExpression[228,278]
              object: MemberExpression[228,261]
                object: Identifier[228,244] name="long_long_member"
                property: Identifier[245,261] name="long_long_member"
              property: Identifier[262,278] name="long_long_member"
            property: Identifier[279,295] name="long_long_member"
          property: Identifier[296,312] name="long_long_member"
  body[2]: ExpressionStatement[316,407]
    expression: NewExpression[316,406]
      callee: MemberExpression[320,404]
        object: MemberExpression[320,387]
          object: MemberExpression[320,370]
            object: MemberExpression[320,353]
              object: Identifier[320,336] name="long_long_member"
              property: Identifier[337,353] name="long_long_member"
            property: Identifier[354,370] name="long_long_member"
          property: Identifier[371,387] name="long_long_member"
        property: Identifier[388,404] name="long_long_member"
  body[3]: ExpressionStatement[408,500]
    expression: NewExpression[408,499]
      callee: MemberExpression[412,496]
        object: MemberExpression[412,479]
          object: MemberExpression[412,462]
            object: MemberExpression[412,445]
              object: Identifier[412,428] name="long_long_member"
              property: Identifier[429,445] name="long_long_member"
            property: Identifier[446,462] name="long_long_member"
          property: Identifier[463,479] name="long_long_member"
        property: Identifier[480,496] name="long_long_member"
      arguments: Identifier[497,498] name="x"
  body[4]: ExpressionStatement[501,594]
    expression: AssignmentExpression[501,593] operator="="
      left: Identifier[501,504] name="foo"
      right: CallExpression[507,593]
        callee: MemberExpression[507,591]
          object: MemberExpression[507,574]
            object: MemberExpression[507,557]
              object: MemberExpression[507,540]
                object: Identifier[507,523] name="long_long_member"
                property: Identifier[524,540] name="long_long_member"
              property: Identifier[541,557] name="long_long_member"
            property: Identifier[558,574] name="long_long_member"
          property: Identifier[575,591] name="long_long_member"
  body[5]: ExpressionStatement[595,682]
    expression: CallExpression[595,681]
      callee: MemberExpression[595,679]
        object: MemberExpression[595,662]
          object: MemberExpression[595,645]
            object: MemberExpression[595,628]
              object: Identifier[595,611] name="long_long_member"
              property: Identifier[612,628] name="long_long_member"
            property: Identifier[629,645] name="long_long_member"
          property: Identifier[646,662] name="long_long_member"
        property: Identifier[663,679] name="long_long_member"
  body[6]: ExpressionStatement[683,771]
    expression: CallExpression[683,770]
      callee: MemberExpression[683,767]
        object: MemberExpression[683,750]
          object: MemberExpression[683,733]
            object: MemberExpression[683,716]
              object: Identifier[683,699] name="long_long_member"
              property: Identifier[700,716] name="long_long_member"
            property: Identifier[717,733] name="long_long_member"
          property: Identifier[734,750] name="long_long_member"
        property: Identifier[751,767] name="long_long_member"
      arguments: Identifier[768,769] name="x"
```

## prints {"mode":"beautify"}: code

```
function functionName() {
  if (true) {
    this._aVeryLongVariableNameToForceLineBreak =
      new this.Promise((resolve, reject) => {});
  }
}

foo =
  new long_long_member.long_long_member.long_long_member.long_long_member
    .long_long_member();
new long_long_member.long_long_member.long_long_member.long_long_member
  .long_long_member();
new long_long_member.long_long_member.long_long_member.long_long_member
  .long_long_member(x);
foo =
  long_long_member.long_long_member.long_long_member.long_long_member
    .long_long_member();
long_long_member.long_long_member.long_long_member.long_long_member
  .long_long_member();
long_long_member.long_long_member.long_long_member.long_long_member
  .long_long_member(x);
```

## prints {"mode":"minify"}: code

```
function functionName(){if(true){this._aVeryLongVariableNameToForceLineBreak=new this.Promise((resolve,reject)=>{})}}foo=new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member;new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member;new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member(x);foo=long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();long_long_member.long_long_member.long_long_member.long_long_member.long_long_member(x);
```

## prints {"mode":"copy"}: code

```
function functionName() {
  // indent to make the line break
  if (true) {
    this._aVeryLongVariableNameToForceLineBreak = new this.Promise(
      (resolve, reject) => {
        // do something
      }
    );
  }
}

foo = new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();
new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();
new long_long_member.long_long_member.long_long_member.long_long_member.long_long_member(x);
foo = long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();
long_long_member.long_long_member.long_long_member.long_long_member.long_long_member();
long_long_member.long_long_member.long_long_member.long_long_member.long_long_member(x);

```
