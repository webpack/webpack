## tokenizes: tokens

```
comment[0,200|2,198|0,2]/* comment[202,348|204,348|202,204]// name[350,353] =[354,355] {[356,357] string[357,360|358,359]="1" :[360,361] name[361,364] }[364,365] comment[366,386|368,386|366,368]// end=387
```

## parses: tree

```
Program[0,387] sourceType="module"
  body: ExpressionStatement[350,365]
    expression: AssignmentExpression[350,365] operator="="
      left: Identifier[350,353] name="foo"
      right: ObjectExpression[356,365]
        properties: Property[357,364] kind="init"
          key: Literal[357,360] value="1" raw="\"1\""
          value: Identifier[361,364] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
foo={1:bar};
```

## prints {"mode":"copy"}: code

```
/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

// DocBlock above is copied from https://github.com/facebook/react/blob/8da0da0937af154b775b243c9d28b6aa50db696b/packages/react-dom/index.js#L1-L8

foo = {"1":bar} // "1" should quoted

```
