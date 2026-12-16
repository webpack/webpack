## tokenizes: tokens

```
name[0,6] =[7,8] name[9,10] ?[13,14] name[19,20] :[23,24] ([25,26] comment[31,47|33,45|31,33]/* ([48,49] name[49,50] )[50,51] ??[56,58] name[59,60] )[63,64] name[66,72] =[73,74] name[76,77] ?[80,81] name[83,84] :[87,88] ([89,90] comment[90,106|92,104|90,92]/* ([107,108] name[108,112] )[112,113] .[113,114] name[114,118] ??[119,121] name[122,126] .[126,127] name[127,140] .[140,141] name[141,145] )[145,146] ;[146,147] comment[149,287|151,287|149,151]// name[288,294] =[295,296] comment[297,322|299,320|297,299]/* ([323,324] name[324,328] )[328,329] .[329,330] name[330,334] ?[337,338] comment[339,364|341,362|339,341]/* ([365,366] name[366,370] )[370,371] :[374,375] ([376,377] comment[377,400|379,398|377,379]/* ([401,402] name[402,406] )[406,407] .[407,408] name[408,412] ??[413,415] comment[416,439|418,437|416,418]/* ([440,441] name[441,445] .[445,446] name[446,459] )[459,460] .[460,461] name[461,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: ExpressionStatement[0,64]
    expression: AssignmentExpression[0,64] operator="="
      left: Identifier[0,6] name="target"
      right: ConditionalExpression[9,64]
        test: Identifier[9,10] name="a"
        consequent: Identifier[19,20] name="b"
        alternate: LogicalExpression[48,60] operator="??"
          left: Identifier[49,50] name="c"
          right: Identifier[59,60] name="d"
  body[1]: ExpressionStatement[66,147]
    expression: AssignmentExpression[66,146] operator="="
      left: Identifier[66,72] name="target"
      right: ConditionalExpression[76,146]
        test: Identifier[76,77] name="a"
        consequent: Identifier[83,84] name="b"
        alternate: LogicalExpression[107,145] operator="??"
          left: MemberExpression[107,118]
            object: Identifier[108,112] name="root"
            property: Identifier[114,118] name="head"
          right: MemberExpression[122,145]
            object: MemberExpression[122,140]
              object: Identifier[122,126] name="root"
              property: Identifier[127,140] name="ownerDocument"
            property: Identifier[141,145] name="head"
  body[2]: ExpressionStatement[288,467]
    expression: AssignmentExpression[288,466] operator="="
      left: Identifier[288,294] name="target"
      right: ConditionalExpression[323,466]
        test: MemberExpression[323,334]
          object: Identifier[324,328] name="root"
          property: Identifier[330,334] name="host"
        consequent: Identifier[366,370] name="root"
        alternate: LogicalExpression[401,465] operator="??"
          left: MemberExpression[401,412]
            object: Identifier[402,406] name="root"
            property: Identifier[408,412] name="head"
          right: MemberExpression[440,465]
            object: MemberExpression[441,459]
              object: Identifier[441,445] name="root"
              property: Identifier[446,459] name="ownerDocument"
            property: Identifier[461,465] name="head"
```

## prints {"mode":"beautify"}: code

```
target = a ? b : c ?? d;

target = a ? b : root.head ?? root.ownerDocument.head;
target = root.host ? root : root.head ?? root.ownerDocument.head;
```

## prints {"mode":"minify"}: code

```
target=a?b:c??d;target=a?b:root.head??root.ownerDocument.head;target=root.host?root:root.head??root.ownerDocument.head;
```

## prints {"mode":"copy"}: code

```
target = a
  ?
    b
  : (
    /** @type {A} */ (c)
    ?? d
  )

target =  a
  ?  b
  : (/** @type {A} */ (root).head ?? root.ownerDocument.head);

// https://github.com/sveltejs/svelte/blob/602a873b6b82bba4e6edc91b039e2f6defbe3fc4/packages/svelte/src/internal/client/dom/css.js#L15-L17
target = /** @type {ShadowRoot} */ (root).host
  ? /** @type {ShadowRoot} */ (root)
  : (/** @type {Document} */ (root).head ?? /** @type {Document} */ (root.ownerDocument).head);

```
