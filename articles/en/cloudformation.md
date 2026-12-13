# How to review AWS infrastructure changes before deploying

2026-12-13 | AWS | cloud

Imagine changing one line in a CloudFormation template and getting a brand-new database. The size of the diff tells you very little about the impact of a deployment.

## Start with the resource’s identity

In a template, the name under `Resources` is the logical ID. Changing it can tell CloudFormation to remove one resource and create another. If you just want to document its purpose, add a comment.

## Read the change set

In the CloudFormation console, select the stack and create a change set using your proposed template. Before executing it, review three columns.

- **Action**. If you expected a modification and see an Add and a Remove, check the logical IDs.
- **Logical ID**. Check every affected resource, including those you didn't edit directly.
- **Replacement**. True means replacement. Conditional means some conditions still need to be evaluated.

If a resource that holds data will be replaced, stop and review your migration and recovery plan. Keeping a copy of the old resource doesn’t transfer its data to the new one.

## Try it without deploying

In a test stack with an S3 bucket, change only its logical ID and update the references. Create a change set, look for the pair of actions and delete the change set without executing it.

A change set can't guarantee sufficient permissions or quota. See the [limits of change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) and the [CloudFormation example on GitHub](https://github.com/ymulenll/cloudformation-tutorial).
