## tokenizes: tokens

```
export[0,6] function[7,15] name[16,21] ([21,22] )[22,23] {[24,25] var[27,30] name[31,40] =[41,42] [[43,44] ][44,45] ;[45,46] for[48,51] ([52,53] var[53,56] name[57,62] =[63,64] num[65,66] ;[66,67] name[68,73] </>/<=/>=[74,75] num[76,77] ;[77,78] name[79,84] ++/--[84,86] )[86,87] {[88,89] try[92,95] {[96,97] throw[98,103] num[104,105] ;[105,106] }[107,108] catch[109,114] ([115,116] name[116,121] )[121,122] {[123,124] name[128,137] .[137,138] name[138,142] ([142,143] ([143,144] )[144,145] =>[146,148] ++/--[149,151] name[151,156] )[156,157] ;[157,158] }[161,162] }[164,165] return[167,173] name[174,183] ;[183,184] }[185,186] export[187,193] function[194,202] name[203,208] ([208,209] )[209,210] {[211,212] var[214,217] name[218,224] ;[224,225] try[227,230] {[231,232] throw[233,238] num[239,240] ;[240,241] }[242,243] catch[244,249] ([250,251] name[251,256] )[256,257] {[258,259] name[262,267] ++/--[267,269] ;[269,270] name[273,279] =[280,281] name[282,287] ;[287,288] }[290,291] return[293,299] name[300,306] ;[306,307] }[308,309] end=310
```

## parses: tree

```
Program[0,310] sourceType="module"
  body[0]: ExportNamedDeclaration[0,186]
    declaration: FunctionDeclaration[7,186]
      id: Identifier[16,21] name="cells"
      body: BlockStatement[24,186]
        body[0]: VariableDeclaration[27,46] kind="var"
          declarations: VariableDeclarator[31,45]
            id: Identifier[31,40] name="callbacks"
            init: ArrayExpression[43,45]
        body[1]: ForStatement[48,165]
          init: VariableDeclaration[53,66] kind="var"
            declarations: VariableDeclarator[57,66]
              id: Identifier[57,62] name="index"
              init: Literal[65,66] value=0 raw="0"
          test: BinaryExpression[68,77] operator="<"
            left: Identifier[68,73] name="index"
            right: Literal[76,77] value=2 raw="2"
          update: UpdateExpression[79,86] operator="++"
            argument: Identifier[79,84] name="index"
          body: BlockStatement[88,165]
            body: TryStatement[92,162]
              block: BlockStatement[96,108]
                body: ThrowStatement[98,106]
                  argument: Literal[104,105] value=1 raw="1"
              handler: CatchClause[109,162]
                param: Identifier[116,121] name="value"
                body: BlockStatement[123,162]
                  body: ExpressionStatement[128,158]
                    expression: CallExpression[128,157]
                      callee: MemberExpression[128,142]
                        object: Identifier[128,137] name="callbacks"
                        property: Identifier[138,142] name="push"
                      arguments: ArrowFunctionExpression[143,156] expression
                        body: UpdateExpression[149,156] prefix operator="++"
                          argument: Identifier[151,156] name="value"
        body[2]: ReturnStatement[167,184]
          argument: Identifier[174,183] name="callbacks"
  body[1]: ExportNamedDeclaration[187,309]
    declaration: FunctionDeclaration[194,309]
      id: Identifier[203,208] name="write"
      body: BlockStatement[211,309]
        body[0]: VariableDeclaration[214,225] kind="var"
          declarations: VariableDeclarator[218,224]
            id: Identifier[218,224] name="result"
        body[1]: TryStatement[227,291]
          block: BlockStatement[231,243]
            body: ThrowStatement[233,241]
              argument: Literal[239,240] value=2 raw="2"
          handler: CatchClause[244,291]
            param: Identifier[251,256] name="value"
            body: BlockStatement[258,291]
              body[0]: ExpressionStatement[262,270]
                expression: UpdateExpression[262,269] operator="++"
                  argument: Identifier[262,267] name="value"
              body[1]: ExpressionStatement[273,288]
                expression: AssignmentExpression[273,287] operator="="
                  left: Identifier[273,279] name="result"
                  right: Identifier[282,287] name="value"
        body[2]: ReturnStatement[293,307]
          argument: Identifier[300,306] name="result"
```

## prints {"mode":"beautify"}: code

```
export function cells() {
  var callbacks = [];
  for (var index = 0; index < 2; index++) {
    try {
      throw 1;
    } catch (value) {
      callbacks.push(() => ++value);
    }
  }
  return callbacks;
}
export function write() {
  var result;
  try {
    throw 2;
  } catch (value) {
    value++;
    result = value;
  }
  return result;
}
```

## prints {"mode":"minify"}: code

```
export function cells(){var callbacks=[];for(var index=0;index<2;index++){try{throw 1}catch(value){callbacks.push(()=>++value)}}return callbacks}export function write(){var result;try{throw 2}catch(value){value++;result=value}return result}
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"ecma":2020},"mangle":true}: code

```
export function cells(){for(var r=[],t=0;t<2;t++){let t=1;r.push(()=>++t)}return r}export function write(){return 3}
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"ecma":2020},"mangle":false}: code

```
export function cells(){for(var callbacks=[],index=0;index<2;index++){let value=1;callbacks.push(()=>++value)}return callbacks}export function write(){return 3}
```

## prints {"mode":"minify","ecma":5,"module":true,"compress":{"ecma":2020},"mangle":false}: code

```
export function cells(){for(var callbacks=[],index=0;index<2;index++)try{throw 1}catch(value){callbacks.push(()=>++value)}return callbacks}export function write(){var result;try{throw 2}catch(value){value++,result=value}return result}
```

## prints {"mode":"copy"}: code

```
export function cells() {
	var callbacks = [];
	for (var index = 0; index < 2; index++) {
		try { throw 1; } catch (value) {
			callbacks.push(() => ++value);
		}
	}
	return callbacks;
}
export function write() {
	var result;
	try { throw 2; } catch (value) {
		value++;
		result = value;
	}
	return result;
}

```
