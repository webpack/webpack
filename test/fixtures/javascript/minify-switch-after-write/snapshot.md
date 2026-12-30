## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] if[25,27] ([28,29] name[29,33] )[33,34] {[35,36] name[39,43] .[43,44] name[44,49] =[50,51] true[52,56] ;[56,57] switch[60,66] ([67,68] name[68,72] .[72,73] name[73,77] )[77,78] {[79,80] case[84,88] num[89,90] :[90,91] return[92,98] string[99,105|100,104]="none" ;[105,106] case[110,114] num[115,116] :[116,117] return[118,124] string[125,130|126,129]="one" ;[130,131] default[135,142] :[142,143] return[144,150] string[151,157|152,156]="many" ;[157,158] }[161,162] }[164,165] }[166,167] name[168,175] .[175,176] name[176,179] ([179,180] name[180,186] ([186,187] null[187,191] )[191,192] ,[192,193] name[194,200] ([200,201] {[201,202] name[203,206] name[207,211] ([211,212] )[212,213] {[214,215] name[216,223] .[223,224] name[224,227] ([227,228] this[228,232] .[232,233] name[233,238] )[238,239] ;[239,240] return[241,247] num[248,249] ;[249,250] }[251,252] }[253,254] )[254,255] )[255,256] ;[256,257] end=258
```

## parses: tree

```
Program[0,258] sourceType="module"
  body[0]: FunctionDeclaration[0,167]
    id: Identifier[9,15] name="update"
    params: Identifier[16,20] name="item"
    body: BlockStatement[22,167]
      body: IfStatement[25,165]
        test: Identifier[29,33] name="item"
        consequent: BlockStatement[35,165]
          body[0]: ExpressionStatement[39,57]
            expression: AssignmentExpression[39,56] operator="="
              left: MemberExpression[39,49]
                object: Identifier[39,43] name="item"
                property: Identifier[44,49] name="ready"
              right: Literal[52,56] value=true raw="true"
          body[1]: SwitchStatement[60,162]
            discriminant: MemberExpression[68,77]
              object: Identifier[68,72] name="item"
              property: Identifier[73,77] name="kind"
            cases[0]: SwitchCase[84,106]
              test: Literal[89,90] value=0 raw="0"
              consequent: ReturnStatement[92,106]
                argument: Literal[99,105] value="none" raw="\"none\""
            cases[1]: SwitchCase[110,131]
              test: Literal[115,116] value=1 raw="1"
              consequent: ReturnStatement[118,131]
                argument: Literal[125,130] value="one" raw="\"one\""
            cases[2]: SwitchCase[135,158]
              consequent: ReturnStatement[144,158]
                argument: Literal[151,157] value="many" raw="\"many\""
  body[1]: ExpressionStatement[168,257]
    expression: CallExpression[168,256]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments[0]: CallExpression[180,192]
        callee: Identifier[180,186] name="update"
        arguments: Literal[187,191] raw="null"
      arguments[1]: CallExpression[194,255]
        callee: Identifier[194,200] name="update"
        arguments: ObjectExpression[201,254]
          properties: Property[203,252] kind="get"
            key: Identifier[207,211] name="kind"
            value: FunctionExpression[211,252]
              body: BlockStatement[214,252]
                body[0]: ExpressionStatement[216,240]
                  expression: CallExpression[216,239]
                    callee: MemberExpression[216,227]
                      object: Identifier[216,223] name="console"
                      property: Identifier[224,227] name="log"
                    arguments: MemberExpression[228,238]
                      object: ThisExpression[228,232]
                      property: Identifier[233,238] name="ready"
                body[1]: ReturnStatement[241,250]
                  argument: Literal[248,249] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function update(item) {
  if (item) {
    item.ready = true;
    switch (item.kind) {
      case 0:
        return "none";
      case 1:
        return "one";
      default:
        return "many";
    }
  }
}
console.log(
  update(null),
  update({
    get kind() {
      console.log(this.ready);
      return 1;
    },
  })
);
```

## prints {"mode":"minify"}: code

```
function update(item){if(item){item.ready=true;switch(item.kind){case 0:return"none";case 1:return"one";default:return"many"}}}console.log(update(null),update({get kind(){console.log(this.ready);return 1}}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function update(item){if(item)switch(item.ready=!0,item.kind){case 0:return"none";case 1:return"one";default:return"many"}}console.log(update(null),update({get kind(){return console.log(this.ready),1}}));
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
function update(item){if(item){item.ready=!0;switch(item.kind){case 0:return"none";case 1:return"one";default:return"many"}}}console.log(update(null),update({get kind(){console.log(this.ready);return 1}}));
```

## prints {"mode":"copy"}: code

```
function update(item) {
	if (item) {
		item.ready = true;
		switch (item.kind) {
			case 0: return "none";
			case 1: return "one";
			default: return "many";
		}
	}
}
console.log(update(null), update({ get kind() { console.log(this.ready); return 1; } }));

```
