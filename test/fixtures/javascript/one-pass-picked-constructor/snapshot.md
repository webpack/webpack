## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] new[14,17] {[18,19] name[22,23] :[23,24] function[25,33] ([34,35] name[35,36] )[36,37] {[38,39] this[43,47] .[47,48] name[48,49] =[50,51] name[52,53] ;[53,54] }[57,58] }[60,61] .[61,62] name[62,63] ([63,64] num[64,66] )[66,67] .[67,68] name[68,69] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] new[87,90] {[91,92] name[95,96] :[96,97] class[98,103] {[104,105] name[109,120] ([120,121] name[121,122] )[122,123] {[124,125] this[130,134] .[134,135] name[135,136] =[137,138] name[139,140] ;[140,141] }[145,146] }[149,150] }[152,153] .[153,154] name[154,155] ([155,156] num[156,157] )[157,158] .[158,159] name[159,160] )[161,162] ;[162,163] try[164,167] {[168,169] new[171,174] {[175,176] name[177,178] :[178,179] ([180,181] )[181,182] =>[183,185] num[186,187] }[188,189] .[189,190] name[190,191] ([191,192] )[192,193] ;[193,194] }[195,196] catch[197,202] ([203,204] name[204,205] )[205,206] {[207,208] name[210,217] .[217,218] name[218,221] ([221,222] name[222,223] .[223,224] name[224,228] )[228,229] ;[229,230] }[231,232] try[233,236] {[237,238] new[240,243] {[244,245] name[246,247] ([247,248] )[248,249] {[250,251] }[251,252] }[253,254] .[254,255] name[255,256] ([256,257] )[257,258] ;[258,259] }[260,261] catch[262,267] ([268,269] name[269,270] )[270,271] {[272,273] name[275,282] .[282,283] name[283,286] ([286,287] name[287,288] .[288,289] name[289,293] )[293,294] ;[294,295] }[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: ExpressionStatement[0,72]
    expression: CallExpression[0,71]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[14,69]
        object: NewExpression[14,67]
          callee: MemberExpression[18,63]
            object: ObjectExpression[18,61]
              properties: Property[22,58] kind="init"
                key: Identifier[22,23] name="f"
                value: FunctionExpression[25,58]
                  params: Identifier[35,36] name="a"
                  body: BlockStatement[38,58]
                    body: ExpressionStatement[43,54]
                      expression: AssignmentExpression[43,53] operator="="
                        left: MemberExpression[43,49]
                          object: ThisExpression[43,47]
                          property: Identifier[48,49] name="a"
                        right: Identifier[52,53] name="a"
            property: Identifier[62,63] name="f"
          arguments: Literal[64,66] value=42 raw="42"
        property: Identifier[68,69] name="a"
  body[1]: ExpressionStatement[73,163]
    expression: CallExpression[73,162]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments: MemberExpression[87,160]
        object: NewExpression[87,158]
          callee: MemberExpression[91,155]
            object: ObjectExpression[91,153]
              properties: Property[95,150] kind="init"
                key: Identifier[95,96] name="f"
                value: ClassExpression[98,150]
                  body: ClassBody[104,150]
                    body: MethodDefinition[109,146] kind="constructor"
                      key: Identifier[109,120] name="constructor"
                      value: FunctionExpression[120,146]
                        params: Identifier[121,122] name="b"
                        body: BlockStatement[124,146]
                          body: ExpressionStatement[130,141]
                            expression: AssignmentExpression[130,140] operator="="
                              left: MemberExpression[130,136]
                                object: ThisExpression[130,134]
                                property: Identifier[135,136] name="b"
                              right: Identifier[139,140] name="b"
            property: Identifier[154,155] name="f"
          arguments: Literal[156,157] value=7 raw="7"
        property: Identifier[159,160] name="b"
  body[2]: TryStatement[164,232]
    block: BlockStatement[168,196]
      body: ExpressionStatement[171,194]
        expression: NewExpression[171,193]
          callee: MemberExpression[175,191]
            object: ObjectExpression[175,189]
              properties: Property[177,187] kind="init"
                key: Identifier[177,178] name="f"
                value: ArrowFunctionExpression[180,187] expression
                  body: Literal[186,187] value=1 raw="1"
            property: Identifier[190,191] name="f"
    handler: CatchClause[197,232]
      param: Identifier[204,205] name="e"
      body: BlockStatement[207,232]
        body: ExpressionStatement[210,230]
          expression: CallExpression[210,229]
            callee: MemberExpression[210,221]
              object: Identifier[210,217] name="console"
              property: Identifier[218,221] name="log"
            arguments: MemberExpression[222,228]
              object: Identifier[222,223] name="e"
              property: Identifier[224,228] name="name"
  body[3]: TryStatement[233,297]
    block: BlockStatement[237,261]
      body: ExpressionStatement[240,259]
        expression: NewExpression[240,258]
          callee: MemberExpression[244,256]
            object: ObjectExpression[244,254]
              properties: Property[246,252] method kind="init"
                key: Identifier[246,247] name="f"
                value: FunctionExpression[247,252]
                  body: BlockStatement[250,252]
            property: Identifier[255,256] name="f"
    handler: CatchClause[262,297]
      param: Identifier[269,270] name="e"
      body: BlockStatement[272,297]
        body: ExpressionStatement[275,295]
          expression: CallExpression[275,294]
            callee: MemberExpression[275,286]
              object: Identifier[275,282] name="console"
              property: Identifier[283,286] name="log"
            arguments: MemberExpression[287,293]
              object: Identifier[287,288] name="e"
              property: Identifier[289,293] name="name"
```

## prints {"mode":"beautify"}: code

```
console.log(
  new {
    f: function (a) {
      this.a = a;
    },
  }.f(42).a
);
console.log(
  new {
    f: class {
      constructor(b) {
        this.b = b;
      }
    },
  }.f(7).b
);
try {
  new { f: () => 1 }.f();
} catch (e) {
  console.log(e.name);
}
try {
  new { f() {} }.f();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
console.log(new{f:function(a){this.a=a}}.f(42).a);console.log(new{f:class{constructor(b){this.b=b}}}.f(7).b);try{new{f:()=>1}.f}catch(e){console.log(e.name)}try{new{f(){}}.f}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(new function(a){this.a=a}(42).a),console.log(new class{constructor(b){this.b=b}}(7).b);try{new{f:()=>1}.f}catch(e){console.log(e.name)}try{new{f(){}}.f}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(new function(a){this.a=a}(42).a),console.log(new class{constructor(b){this.b=b}}(7).b);try{new{f:()=>1}.f}catch(e){console.log(e.name)}try{new{f(){}}.f}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
console.log(
	new {
		f: function (a) {
			this.a = a;
		}
	}.f(42).a
);
console.log(
	new {
		f: class {
			constructor(b) {
				this.b = b;
			}
		}
	}.f(7).b
);
try {
	new { f: () => 1 }.f();
} catch (e) {
	console.log(e.name);
}
try {
	new { f() {} }.f();
} catch (e) {
	console.log(e.name);
}

```
