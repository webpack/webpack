## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] [[10,11] ][11,12] ;[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] if[29,31] ([31,32] !/~[32,33] ([33,34] name[34,35] </>/<=/>=[35,36] name[36,37] )[37,38] )[38,39] return[39,45] this[46,50] ;[50,51] name[51,56] .[56,57] name[57,61] ([61,62] string[62,69|63,68]="first" )[69,70] ;[70,71] name[71,76] .[76,77] name[77,81] ([81,82] string[82,90|83,89]="second" )[90,91] ;[91,92] return[92,98] this[99,103] }[103,104] name[104,111] .[111,112] name[112,116] =[116,117] name[117,118] ;[118,119] var[119,122] name[123,124] =[124,125] {[125,126] name[126,133] ([133,134] )[134,135] {[135,136] name[136,141] .[141,142] name[142,146] ([146,147] string[147,150|148,149]="a" )[150,151] ;[151,152] return[152,158] num[159,160] }[160,161] }[161,162] ,[162,163] name[163,164] =[164,165] {[165,166] name[166,173] ([173,174] )[174,175] {[175,176] name[176,181] .[181,182] name[182,186] ([186,187] string[187,190|188,189]="b" )[190,191] ;[191,192] return[192,198] num[199,200] }[200,201] }[201,202] ;[202,203] name[203,204] ([204,205] name[205,206] ,[206,207] name[207,208] )[208,209] ;[209,210] name[210,217] .[217,218] name[218,221] ([221,222] name[222,227] .[227,228] name[228,232] ([232,233] string[233,236|234,235]="," )[236,237] )[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,9] name="steps"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[13,104]
    id: Identifier[22,23] name="f"
    params[0]: Identifier[24,25] name="a"
    params[1]: Identifier[26,27] name="b"
    body: BlockStatement[28,104]
      body[0]: IfStatement[29,51]
        test: UnaryExpression[32,38] prefix operator="!"
          argument: BinaryExpression[34,37] operator="<"
            left: Identifier[34,35] name="a"
            right: Identifier[36,37] name="b"
        consequent: ReturnStatement[39,51]
          argument: ThisExpression[46,50]
      body[1]: ExpressionStatement[51,71]
        expression: CallExpression[51,70]
          callee: MemberExpression[51,61]
            object: Identifier[51,56] name="steps"
            property: Identifier[57,61] name="push"
          arguments: Literal[62,69] value="first" raw="'first'"
      body[2]: ExpressionStatement[71,92]
        expression: CallExpression[71,91]
          callee: MemberExpression[71,81]
            object: Identifier[71,76] name="steps"
            property: Identifier[77,81] name="push"
          arguments: Literal[82,90] value="second" raw="'second'"
      body[3]: ReturnStatement[92,103]
        argument: ThisExpression[99,103]
  body[2]: ExpressionStatement[104,119]
    expression: AssignmentExpression[104,118] operator="="
      left: MemberExpression[104,116]
        object: Identifier[104,111] name="console"
        property: Identifier[112,116] name="keep"
      right: Identifier[117,118] name="f"
  body[3]: VariableDeclaration[119,203] kind="var"
    declarations[0]: VariableDeclarator[123,162]
      id: Identifier[123,124] name="a"
      init: ObjectExpression[125,162]
        properties: Property[126,161] method kind="init"
          key: Identifier[126,133] name="valueOf"
          value: FunctionExpression[133,161]
            body: BlockStatement[135,161]
              body[0]: ExpressionStatement[136,152]
                expression: CallExpression[136,151]
                  callee: MemberExpression[136,146]
                    object: Identifier[136,141] name="steps"
                    property: Identifier[142,146] name="push"
                  arguments: Literal[147,150] value="a" raw="'a'"
              body[1]: ReturnStatement[152,160]
                argument: Literal[159,160] value=1 raw="1"
    declarations[1]: VariableDeclarator[163,202]
      id: Identifier[163,164] name="b"
      init: ObjectExpression[165,202]
        properties: Property[166,201] method kind="init"
          key: Identifier[166,173] name="valueOf"
          value: FunctionExpression[173,201]
            body: BlockStatement[175,201]
              body[0]: ExpressionStatement[176,192]
                expression: CallExpression[176,191]
                  callee: MemberExpression[176,186]
                    object: Identifier[176,181] name="steps"
                    property: Identifier[182,186] name="push"
                  arguments: Literal[187,190] value="b" raw="'b'"
              body[1]: ReturnStatement[192,200]
                argument: Literal[199,200] value=2 raw="2"
  body[4]: ExpressionStatement[203,210]
    expression: CallExpression[203,209]
      callee: Identifier[203,204] name="f"
      arguments[0]: Identifier[205,206] name="a"
      arguments[1]: Identifier[207,208] name="b"
  body[5]: ExpressionStatement[210,238]
    expression: CallExpression[210,238]
      callee: MemberExpression[210,221]
        object: Identifier[210,217] name="console"
        property: Identifier[218,221] name="log"
      arguments: CallExpression[222,237]
        callee: MemberExpression[222,232]
          object: Identifier[222,227] name="steps"
          property: Identifier[228,232] name="join"
        arguments: Literal[233,236] value="," raw="','"
```

## prints {"mode":"beautify"}: code

```
var steps = [];
function f(a, b) {
  if (!(a < b)) return this;
  steps.push("first");
  steps.push("second");
  return this;
}
console.keep = f;
var a =
  {
    valueOf() {
      steps.push("a");
      return 1;
    }
  },
b =
  {
    valueOf() {
      steps.push("b");
      return 2;
    }
  };
f(a, b);
console.log(steps.join(","));
```

## prints {"mode":"minify"}: code

```
var steps=[];function f(a,b){if(!(a<b))return this;steps.push("first");steps.push("second");return this}console.keep=f;var a={valueOf(){steps.push("a");return 1}},b={valueOf(){steps.push("b");return 2}};f(a,b);console.log(steps.join(","));
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
var steps=[];function f(a,b){return a<b&&(steps.push(`first`),steps.push(`second`)),this}console.keep=f;var a={valueOf:()=>(steps.push(`a`),1)},b={valueOf:()=>(steps.push(`b`),2)};f(a,b),console.log(steps.join(`,`));
```

## prints {"mode":"copy"}: code

```
var steps=[];function f(a,b){if(!(a<b))return this;steps.push('first');steps.push('second');return this}console.keep=f;var a={valueOf(){steps.push('a');return 1}},b={valueOf(){steps.push('b');return 2}};f(a,b);console.log(steps.join(','))

```
