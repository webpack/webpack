## tokenizes: tokens

```
comment[0,70|2,70|0,2]// var[71,74] name[75,76] =[77,78] {[79,80] name[82,83] :[83,84] function[85,93] ([94,95] )[95,96] {[97,98] return[101,107] this[108,112] ==/!=/===/!==[113,116] this[117,121] ;[121,122] }[124,125] ,[125,126] name[128,129] :[129,130] function[131,139] ([140,141] )[141,142] {[143,144] return[147,153] this[154,158] ==/!=/===/!==[159,162] this[163,167] ;[167,168] }[170,171] }[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] .[188,189] name[189,190] ([190,191] )[191,192] ,[192,193] name[194,195] .[195,196] name[196,197] ([197,198] )[198,199] )[199,200] ;[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] .[215,216] name[216,217] .[217,218] name[218,222] ([222,223] num[223,224] )[224,225] ,[225,226] name[227,228] .[228,229] name[229,230] .[230,231] name[231,235] ([235,236] string[236,239|237,238]="a" )[239,240] ,[240,241] name[242,243] .[243,244] name[244,245] .[245,246] name[246,250] ([250,251] name[251,260] )[260,261] )[261,262] ;[262,263] end=264
```

## parses: tree

```
Program[0,264] sourceType="module"
  body[0]: VariableDeclaration[71,174] kind="var"
    declarations: VariableDeclarator[75,173]
      id: Identifier[75,76] name="o"
      init: ObjectExpression[79,173]
        properties[0]: Property[82,125] kind="init"
          key: Identifier[82,83] name="u"
          value: FunctionExpression[85,125]
            body: BlockStatement[97,125]
              body: ReturnStatement[101,122]
                argument: BinaryExpression[108,121] operator="==="
                  left: ThisExpression[108,112]
                  right: ThisExpression[117,121]
        properties[1]: Property[128,171] kind="init"
          key: Identifier[128,129] name="v"
          value: FunctionExpression[131,171]
            body: BlockStatement[143,171]
              body: ReturnStatement[147,168]
                argument: BinaryExpression[154,167] operator="!=="
                  left: ThisExpression[154,158]
                  right: ThisExpression[163,167]
  body[1]: ExpressionStatement[175,201]
    expression: CallExpression[175,200]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: CallExpression[187,192]
        callee: MemberExpression[187,190]
          object: Identifier[187,188] name="o"
          property: Identifier[189,190] name="u"
      arguments[1]: CallExpression[194,199]
        callee: MemberExpression[194,197]
          object: Identifier[194,195] name="o"
          property: Identifier[196,197] name="v"
  body[2]: ExpressionStatement[202,263]
    expression: CallExpression[202,262]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments[0]: CallExpression[214,225]
        callee: MemberExpression[214,222]
          object: MemberExpression[214,217]
            object: Identifier[214,215] name="o"
            property: Identifier[216,217] name="u"
          property: Identifier[218,222] name="call"
        arguments: Literal[223,224] value=1 raw="1"
      arguments[1]: CallExpression[227,240]
        callee: MemberExpression[227,235]
          object: MemberExpression[227,230]
            object: Identifier[227,228] name="o"
            property: Identifier[229,230] name="v"
          property: Identifier[231,235] name="call"
        arguments: Literal[236,239] value="a" raw="\"a\""
      arguments[2]: CallExpression[242,261]
        callee: MemberExpression[242,250]
          object: MemberExpression[242,245]
            object: Identifier[242,243] name="o"
            property: Identifier[244,245] name="u"
          property: Identifier[246,250] name="call"
        arguments: Identifier[251,260] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    u: function() {
      return this === this;
    },
    v: function() {
      return this !== this;
    }
  };
console.log(o.u(), o.v());
console.log(o.u.call(1), o.v.call("a"), o.u.call(undefined));
```

## prints {"mode":"minify"}: code

```
var o={u:function(){return this===this},v:function(){return this!==this}};console.log(o.u(),o.v());console.log(o.u.call(1),o.v.call("a"),o.u.call(undefined));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={u:function(){return this==this},v:function(){return this!=this}};console.log(o.u(),o.v()),console.log(o.u.call(1),o.v.call("a"),o.u.call(void 0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={u:function(){return this==this},v:function(){return this!=this}};console.log(o.u(),o.v()),console.log(o.u.call(1),o.v.call("a"),o.u.call(void 0));
```

## prints {"mode":"copy"}: code

```
// `this` is one value of one type, which `==` compares as `===` does.
var o = {
	u: function () {
		return this === this;
	},
	v: function () {
		return this !== this;
	}
};
console.log(o.u(), o.v());
console.log(o.u.call(1), o.v.call("a"), o.u.call(undefined));

```
