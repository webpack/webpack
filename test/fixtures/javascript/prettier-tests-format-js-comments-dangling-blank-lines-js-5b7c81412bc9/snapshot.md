## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] comment[19,31|21,31|19,21]// comment[35,47|37,47|35,37]// comment[50,62|52,62|50,52]// }[63,64] {[66,67] comment[70,85|72,83|70,72]/* comment[89,104|91,102|89,91]/* }[105,106] const[108,113] name[114,120] =[121,122] {[123,124] comment[127,139|129,139|127,129]// comment[144,156|146,156|144,146]// }[157,158] ;[158,159] const[161,166] name[167,172] =[173,174] [[175,176] comment[179,191|181,191|179,181]// comment[195,207|197,207|195,197]// ][208,209] ;[209,210] name[212,216] ([216,217] comment[220,232|222,232|220,222]// comment[236,248|238,248|236,238]// )[249,250] ;[250,251] class[253,258] name[259,260] {[261,262] comment[265,277|267,277|265,267]// comment[281,293|283,293|281,283]// }[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,64]
  body[1]: BlockStatement[66,106]
  body[2]: VariableDeclaration[108,159] kind="const"
    declarations: VariableDeclarator[114,158]
      id: Identifier[114,120] name="object"
      init: ObjectExpression[123,158]
  body[3]: VariableDeclaration[161,210] kind="const"
    declarations: VariableDeclarator[167,209]
      id: Identifier[167,172] name="array"
      init: ArrayExpression[175,209]
  body[4]: ExpressionStatement[212,251]
    expression: CallExpression[212,250]
      callee: Identifier[212,216] name="call"
  body[5]: ClassDeclaration[253,295]
    id: Identifier[259,260] name="A"
    body: ClassBody[261,295]
```

## prints {"mode":"beautify"}: code

```
function foo() {}

{}

const object = {};

const array = [];

call();

class A {}
```

## prints {"mode":"minify"}: code

```
function foo(){}{}const object={};const array=[];call();class A{}
```

## prints {"mode":"copy"}: code

```
function foo() {
  // comment 1

  // comment 2
  // comment 3
}

{
  /* comment 1 */

  /* comment 2 */
}

const object = {
  // comment 1


  // comment 2
};

const array = [
  // comment 1

  // comment 2
];

call(
  // comment 1

  // comment 2
);

class A {
  // comment 1

  // comment 2
}

```
