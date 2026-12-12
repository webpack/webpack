## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] const[16,21] name[22,23] =[24,25] num[26,27] ;[27,28] name[29,32] name[33,34] =[35,36] [[37,38] ([38,39] ([39,40] name[40,41] )[41,42] =>[43,45] name[46,47] +/-[48,49] num[50,51] )[51,52] ([52,53] name[53,54] )[54,55] ,[55,56] ([57,58] ([58,59] name[59,60] )[60,61] =>[62,64] num[65,66] )[66,67] ([67,68] name[68,73] )[73,74] ,[74,75] ([76,77] function[77,85] ([86,87] )[87,88] {[89,90] return[91,97] name[98,102] ([102,103] string[103,106|104,105]="a" )[106,107] }[108,109] )[109,110] ([110,111] )[111,112] ,[112,113] ([114,115] function[115,123] ([124,125] )[125,126] {[127,128] return[129,135] ([136,137] )[137,138] =>[139,141] this[142,146] }[147,148] )[148,149] ([149,150] )[150,151] ,[151,152] ([153,154] function[154,162] ([163,164] )[164,165] {[166,167] return[168,174] ([175,176] )[176,177] =>[178,180] name[181,190] }[191,192] )[192,193] ([193,194] )[194,195] ][195,196] ;[196,197] const[198,203] name[204,209] =[210,211] num[212,213] ;[213,214] return[215,221] name[222,223] }[224,225] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body: FunctionDeclaration[0,225]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,225]
      body[0]: VariableDeclaration[16,28] kind="const"
        declarations: VariableDeclarator[22,27]
          id: Identifier[22,23] name="k"
          init: Literal[26,27] value=1 raw="1"
      body[1]: VariableDeclaration[29,197] kind="let"
        declarations: VariableDeclarator[33,196]
          id: Identifier[33,34] name="r"
          init: ArrayExpression[37,196]
            elements[0]: CallExpression[38,55]
              callee: ArrowFunctionExpression[39,51] expression
                params: Identifier[40,41] name="x"
                body: BinaryExpression[46,51] operator="+"
                  left: Identifier[46,47] name="x"
                  right: Literal[50,51] value=1 raw="1"
              arguments: Identifier[53,54] name="k"
            elements[1]: CallExpression[57,74]
              callee: ArrowFunctionExpression[58,66] expression
                params: Identifier[59,60] name="x"
                body: Literal[65,66] value=1 raw="1"
              arguments: Identifier[68,73] name="later"
            elements[2]: CallExpression[76,112]
              callee: FunctionExpression[77,109]
                body: BlockStatement[89,109]
                  body: ReturnStatement[91,107]
                    argument: CallExpression[98,107]
                      callee: Identifier[98,102] name="eval"
                      arguments: Literal[103,106] value="a" raw="\"a\""
            elements[3]: CallExpression[114,151]
              callee: FunctionExpression[115,148]
                body: BlockStatement[127,148]
                  body: ReturnStatement[129,146]
                    argument: ArrowFunctionExpression[136,146] expression
                      body: ThisExpression[142,146]
            elements[4]: CallExpression[153,195]
              callee: FunctionExpression[154,192]
                body: BlockStatement[166,192]
                  body: ReturnStatement[168,190]
                    argument: ArrowFunctionExpression[175,190] expression
                      body: Identifier[181,190] name="arguments"
      body[2]: VariableDeclaration[198,214] kind="const"
        declarations: VariableDeclarator[204,213]
          id: Identifier[204,209] name="later"
          init: Literal[212,213] value=2 raw="2"
      body[3]: ReturnStatement[215,223]
        argument: Identifier[222,223] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  const k = 1;
  let r =
    [
      (x => x + 1)(k),
      (x => 1)(later),
      function() {
        return eval("a");
      }(),
      function() {
        return () => this;
      }(),
      function() {
        return () => arguments;
      }()
    ];
  const later = 2;
  return r;
}
```

## prints {"mode":"minify"}: code

```
function f(a){const k=1;let r=[(x=>x+1)(k),(x=>1)(later),function(){return eval("a")}(),function(){return()=>this}(),function(){return()=>arguments}()];const later=2;return r}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){const k=1;let r=[k+1,(later,1),function(){return eval("a")}(),function(){return()=>this}(),function(){return()=>arguments}()];const later=2;return r}
```

## prints {"mode":"copy"}: code

```
function f(a) { const k = 1; let r = [((x) => x + 1)(k), ((x) => 1)(later), (function () { return eval("a") })(), (function () { return () => this })(), (function () { return () => arguments })()]; const later = 2; return r }
```
