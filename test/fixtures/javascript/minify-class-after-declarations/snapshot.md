## tokenizes: tokens

```
class[0,5] name[6,14] {[15,16] name[18,23] ([23,24] )[24,25] {[26,27] return[30,36] name[37,41] ;[41,42] }[44,45] }[46,47] class[48,53] name[54,58] {[59,60] name[62,67] ([67,68] )[68,69] {[70,71] return[74,80] name[81,85] ;[85,86] }[88,89] }[90,91] const[92,97] name[98,102] =[103,104] string[105,110|106,109]="yes" ;[110,111] name[112,119] .[119,120] name[120,123] ([123,124] new[124,127] name[128,136] ([136,137] )[137,138] .[138,139] name[139,144] ([144,145] )[145,146] ,[146,147] new[148,151] name[152,156] ([156,157] )[157,158] .[158,159] name[159,164] ([164,165] )[165,166] )[166,167] ;[167,168] class[169,174] name[175,179] {[180,181] }[181,182] const[183,188] name[189,195] =[196,197] name[198,204] .[204,205] name[205,209] ([209,210] {[210,211] }[211,212] )[212,213] ;[213,214] name[215,222] .[222,223] name[223,226] ([226,227] name[227,233] ,[233,234] name[235,241] ,[241,242] new[243,246] name[247,251] ([251,252] )[252,253] .[253,254] name[254,265] .[265,266] name[266,270] )[270,271] ;[271,272] end=273
```

## parses: tree

```
Program[0,273] sourceType="module"
  body[0]: ClassDeclaration[0,47]
    id: Identifier[6,14] name="Retained"
    body: ClassBody[15,47]
      body: MethodDefinition[18,45] kind="method"
        key: Identifier[18,23] name="value"
        value: FunctionExpression[23,45]
          body: BlockStatement[26,45]
            body: ReturnStatement[30,42]
              argument: Identifier[37,41] name="word"
  body[1]: ClassDeclaration[48,91]
    id: Identifier[54,58] name="Word"
    body: ClassBody[59,91]
      body: MethodDefinition[62,89] kind="method"
        key: Identifier[62,67] name="value"
        value: FunctionExpression[67,89]
          body: BlockStatement[70,89]
            body: ReturnStatement[74,86]
              argument: Identifier[81,85] name="word"
  body[2]: VariableDeclaration[92,111] kind="const"
    declarations: VariableDeclarator[98,110]
      id: Identifier[98,102] name="word"
      init: Literal[105,110] value="yes" raw="\"yes\""
  body[3]: ExpressionStatement[112,168]
    expression: CallExpression[112,167]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments[0]: CallExpression[124,146]
        callee: MemberExpression[124,144]
          object: NewExpression[124,138]
            callee: Identifier[128,136] name="Retained"
          property: Identifier[139,144] name="value"
      arguments[1]: CallExpression[148,166]
        callee: MemberExpression[148,164]
          object: NewExpression[148,158]
            callee: Identifier[152,156] name="Word"
          property: Identifier[159,164] name="value"
  body[4]: ClassDeclaration[169,182]
    id: Identifier[175,179] name="Name"
    body: ClassBody[180,182]
  body[5]: VariableDeclaration[183,214] kind="const"
    declarations: VariableDeclarator[189,213]
      id: Identifier[189,195] name="prefix"
      init: CallExpression[198,213]
        callee: MemberExpression[198,209]
          object: Identifier[198,204] name="Object"
          property: Identifier[205,209] name="keys"
        arguments: ObjectExpression[210,212]
  body[6]: ExpressionStatement[215,272]
    expression: CallExpression[215,271]
      callee: MemberExpression[215,226]
        object: Identifier[215,222] name="console"
        property: Identifier[223,226] name="log"
      arguments[0]: Identifier[227,233] name="prefix"
      arguments[1]: Identifier[235,241] name="prefix"
      arguments[2]: MemberExpression[243,270]
        object: MemberExpression[243,265]
          object: NewExpression[243,253]
            callee: Identifier[247,251] name="Name"
          property: Identifier[254,265] name="constructor"
        property: Identifier[266,270] name="name"
```

## prints {"mode":"beautify"}: code

```
class Retained {
  value() {
    return word;
  }
}
class Word {
  value() {
    return word;
  }
}
const word = "yes";
console.log((new Retained).value(), (new Word).value());
class Name {}
const prefix = Object.keys({});
console.log(prefix, prefix, (new Name).constructor.name);
```

## prints {"mode":"minify"}: code

```
class Retained{value(){return word}}class Word{value(){return word}}const word="yes";console.log((new Retained).value(),(new Word).value());class Name{}const prefix=Object.keys({});console.log(prefix,prefix,(new Name).constructor.name);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
class Word{value(){return word}}class Name{}globalThis.Name=Name;let word="yes";console.log((new Word).value(),(new Name).constructor.name);
```

## prints {"mode":"minify","compress":{"top_retain":"Retained"},"mangle":false}: code

```
class Retained{value(){return word}}let word="yes";console.log((new Retained).value(),(new class{value(){return word}}).value());class Name{}let prefix=[];console.log(prefix,prefix,(new Name).constructor.name);
```

## prints {"mode":"copy"}: code

```
class Retained {
	value() {
		return word;
	}
}
class Word {
	value() {
		return word;
	}
}
const word = "yes";
console.log(new Retained().value(), new Word().value());
class Name {}
const prefix = Object.keys({});
console.log(prefix, prefix, new Name().constructor.name);

```
