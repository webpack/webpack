## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,16|11,16]="first" =[17,18] num[19,20] ;[20,21] privateId[22,29|23,29]="second" =[30,31] num[32,33] ;[33,34] name[35,38] ([38,39] )[39,40] {[41,42] return[43,49] this[50,54] .[54,55] privateId[55,61|56,61]="first" +/-[62,63] this[64,68] .[68,69] privateId[69,76|70,76]="second" ;[76,77] }[78,79] }[80,81] name[82,89] .[89,90] name[90,93] ([93,94] new[94,97] name[98,99] ([99,100] )[100,101] .[101,102] name[102,105] ([105,106] )[106,107] )[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ClassDeclaration[0,81]
    id: Identifier[6,7] name="K"
    body: ClassBody[8,81]
      body[0]: PropertyDefinition[10,21]
        key: PrivateIdentifier[10,16] name="first"
        value: Literal[19,20] value=1 raw="1"
      body[1]: PropertyDefinition[22,34]
        key: PrivateIdentifier[22,29] name="second"
        value: Literal[32,33] value=2 raw="2"
      body[2]: MethodDefinition[35,79] kind="method"
        key: Identifier[35,38] name="get"
        value: FunctionExpression[38,79]
          body: BlockStatement[41,79]
            body: ReturnStatement[43,77]
              argument: BinaryExpression[50,76] operator="+"
                left: MemberExpression[50,61]
                  object: ThisExpression[50,54]
                  property: PrivateIdentifier[55,61] name="first"
                right: MemberExpression[64,76]
                  object: ThisExpression[64,68]
                  property: PrivateIdentifier[69,76] name="second"
  body[1]: ExpressionStatement[82,109]
    expression: CallExpression[82,108]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments: CallExpression[94,107]
        callee: MemberExpression[94,105]
          object: NewExpression[94,101]
            callee: Identifier[98,99] name="K"
          property: Identifier[102,105] name="get"
```

## prints {"mode":"beautify"}: code

```
class K {
  #first=1;
  #second=2;
  get() {
    return this.#first + this.#second;
  }
}
console.log((new K()).get());
```

## prints {"mode":"minify"}: code

```
class K{#first=1;#second=2;get(){return this.#first+this.#second}}console.log((new K).get());
```

## prints {"mode":"copy"}: code

```
class K { #first = 1; #second = 2; get() { return this.#first + this.#second; } } console.log(new K().get());
```
